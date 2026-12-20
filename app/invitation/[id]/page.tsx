import { Suspense } from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import TemplateRenderer from "@/components/templates/TemplateRenderer";
import { InvitationData } from "@/types/invitation";
import { Sparkles } from "lucide-react";
import { getDemoInvitation } from "@/lib/demoInvitations";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const demo = getDemoInvitation(id);
  if (demo) {
    return {
      title: `${demo.brideName} & ${demo.groomName} Wedding Invitation`,
      description: `Join us for the wedding of ${demo.brideName} & ${demo.groomName} on ${demo.weddingDate}.`,
    };
  }

  const invitation = await prisma.invitation.findUnique({ where: { id } });
  if (!invitation) return { title: "Invitation Not Found" };

  return {
    title: `${invitation.brideName} & ${invitation.groomName} Wedding Invitation`,
    description: `Join us for the wedding of ${invitation.brideName} & ${invitation.groomName} on ${invitation.weddingDate}.`,
  };
}

function InvitationSkeleton() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center font-serif">
      <div className="text-center space-y-4">
        <Sparkles className="w-10 h-10 text-amber-500 animate-spin mx-auto" />
        <p className="text-sm tracking-widest uppercase text-amber-200/80 animate-pulse">
          Loading Wedding Invitation...
        </p>
      </div>
    </div>
  );
}

async function InvitationContent({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ package?: string }>;
}) {
  const { id } = await params;
  const sParams = searchParams ? await searchParams : undefined;
  const packageOverride = sParams?.package;

  // First check if this is an instant demo invitation
  const demo = getDemoInvitation(id, packageOverride);
  if (demo) {
    return <TemplateRenderer invitation={demo} />;
  }

  const invitation = await prisma.invitation.findUnique({
    where: { id },
    include: {
      guests: {
        orderBy: { createdAt: "desc" }
      }
    }
  });

  if (!invitation) {
    notFound();
  }

  // Convert nullable DB fields & dates to string format for client serialization
  const serialized: InvitationData = {
    id: invitation.id,
    status: invitation.status as any,
    templateId: invitation.templateId,
    brideName: invitation.brideName,
    groomName: invitation.groomName,
    weddingDate: invitation.weddingDate,
    weddingTime: invitation.weddingTime,
    venueName: invitation.venueName,
    venueAddress: invitation.venueAddress,
    googleMapsUrl: invitation.googleMapsUrl || undefined,
    heroImageUrl: invitation.heroImageUrl || undefined,
    loveStory: invitation.loveStory || undefined,
    customMessage: invitation.customMessage || undefined,
    dressCode: invitation.dressCode || undefined,
    dressCodeColors: invitation.dressCodeColors || undefined,
    contactEmail: invitation.contactEmail,
    contactPhone: invitation.contactPhone,
    cardImageUrl: invitation.cardImageUrl || undefined,
    paymentStatus: invitation.paymentStatus as any,
    paymentAmount: invitation.paymentAmount,
    createdAt: invitation.createdAt.toISOString(),
    updatedAt: invitation.updatedAt.toISOString(),
    guests: invitation.guests.map((g) => ({
      id: g.id,
      invitationId: g.invitationId,
      guestCode: g.guestCode,
      name: g.name,
      email: g.email || undefined,
      phone: g.phone || undefined,
      status: g.status as any,
      plusOnes: g.plusOnes,
      mealPreference: g.mealPreference || undefined,
      dietaryNotes: g.dietaryNotes || undefined,
      songRequest: g.songRequest || undefined,
      message: g.message || undefined,
      checkedIn: g.checkedIn,
      checkedInAt: g.checkedInAt ? g.checkedInAt.toISOString() : undefined,
      createdAt: g.createdAt.toISOString(),
      updatedAt: g.updatedAt.toISOString()
    }))
  };

  return <TemplateRenderer invitation={serialized} />;
}

export default function PublicInvitationPage({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ package?: string }>;
}) {
  return (
    <Suspense fallback={<InvitationSkeleton />}>
      <InvitationContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

