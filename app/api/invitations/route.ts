import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const invitations = await prisma.invitation.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { guests: true }
        }
      }
    });

    // Safely attach paymentScreenshotUrl from SQLite database
    try {
      const rows: any[] = await prisma.$queryRawUnsafe(
        `SELECT id, paymentScreenshotUrl FROM Invitation`
      );
      const map = new Map(rows.map((r) => [r.id, r.paymentScreenshotUrl]));
      const enriched = invitations.map((inv) => ({
        ...inv,
        paymentScreenshotUrl: map.get(inv.id) || null
      }));
      return NextResponse.json(enriched);
    } catch {
      return NextResponse.json(invitations);
    }
  } catch (error) {
    console.error("GET /api/invitations error:", error);
    return NextResponse.json({ error: "Failed to fetch invitations" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    const {
      templateId,
      brideName,
      groomName,
      weddingDate,
      weddingTime,
      venueName,
      venueAddress,
      googleMapsUrl,
      heroImageUrl,
      loveStory,
      customMessage,
      dressCode,
      dressCodeColors,
      contactEmail,
      contactPhone,
      cardImageUrl,
      paymentScreenshotUrl,
      paymentAmount
    } = body;

    if (!brideName || !groomName || !weddingDate || !contactEmail) {
      return NextResponse.json(
        { error: "Bride name, Groom name, Wedding date, and Contact email are required." },
        { status: 400 }
      );
    }

    // Recorded with pending review status for admin verification
    const newInvitation = await prisma.invitation.create({
      data: {
        status: "PENDING_REVIEW",
        templateId: templateId || "royal-gold",
        brideName,
        groomName,
        weddingDate,
        weddingTime: weddingTime || "16:00",
        venueName: venueName || "Grand Ballroom",
        venueAddress: venueAddress || "123 Elegance Way",
        googleMapsUrl: googleMapsUrl || null,
        heroImageUrl: heroImageUrl || null,
        loveStory: loveStory || null,
        customMessage: customMessage || "We request the honor of your presence at our wedding celebration.",
        dressCode: dressCode || "Formal / Black Tie Optional",
        dressCodeColors: dressCodeColors || "#0F172A,#B45309,#F8FAFC",
        contactEmail,
        contactPhone: contactPhone || "",
        cardImageUrl: cardImageUrl || null,
        paymentStatus: paymentScreenshotUrl ? "PENDING_VERIFICATION" : "UNPAID",
        paymentAmount: paymentAmount ? parseFloat(paymentAmount) : 1500.00
      }
    });

    // Safely store paymentScreenshotUrl into SQLite table directly
    if (paymentScreenshotUrl) {
      try {
        await prisma.$executeRawUnsafe(
          `UPDATE Invitation SET paymentScreenshotUrl = ? WHERE id = ?`,
          paymentScreenshotUrl,
          newInvitation.id
        );
      } catch (dbErr) {
        console.error("Failed to store paymentScreenshotUrl in SQLite:", dbErr);
      }
    }

    return NextResponse.json(
      {
        ...newInvitation,
        paymentScreenshotUrl: paymentScreenshotUrl || null
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/invitations error:", error);
    return NextResponse.json({ error: "Failed to create invitation request" }, { status: 500 });
  }
}

