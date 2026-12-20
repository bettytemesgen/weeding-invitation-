import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateGuestCode } from "@/lib/qr";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const invitation = await prisma.invitation.findUnique({
      where: { id }
    });

    if (!invitation) {
      return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
    }

    if (invitation.status !== "APPROVED") {
      return NextResponse.json(
        { error: "RSVP registration is locked. This wedding invitation is in draft preview mode pending host payment and admin verification." },
        { status: 403 }
      );
    }

    const {
      name,
      email,
      phone,
      status,
      plusOnes,
      mealPreference,
      dietaryNotes,
      songRequest,
      message
    } = body;

    if (!name) {
      return NextResponse.json({ error: "Guest name is required" }, { status: 400 });
    }

    const guestCode = generateGuestCode(invitation.brideName, invitation.groomName);

    const guest = await prisma.guest.create({
      data: {
        invitationId: invitation.id,
        guestCode,
        name,
        email: email || null,
        phone: phone || null,
        status: status || "ATTENDING",
        plusOnes: parseInt(plusOnes) || 1,
        mealPreference: mealPreference || null,
        dietaryNotes: dietaryNotes || null,
        songRequest: songRequest || null,
        message: message || null,
        checkedIn: false
      }
    });

    return NextResponse.json(guest, { status: 201 });
  } catch (error) {
    console.error("POST /api/invitations/[id]/rsvp error:", error);
    return NextResponse.json({ error: "Failed to submit RSVP" }, { status: 500 });
  }
}
