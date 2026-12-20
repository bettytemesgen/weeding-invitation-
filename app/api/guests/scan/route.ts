import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { guestCode, invitationId } = await req.json();

    if (!guestCode) {
      return NextResponse.json({ error: "Guest QR code is required" }, { status: 400 });
    }

    const cleanCode = guestCode.trim().toUpperCase();

    const guest = await prisma.guest.findFirst({
      where: {
        guestCode: cleanCode,
        ...(invitationId ? { invitationId } : {})
      },
      include: {
        invitation: {
          select: {
            status: true,
            brideName: true,
            groomName: true,
            venueName: true
          }
        }
      }
    });

    if (!guest) {
      return NextResponse.json(
        {
          success: false,
          result: "INVALID",
          message: "Invalid ticket QR code. No guest found with this code."
        },
        { status: 404 }
      );
    }

    if (guest.invitation && guest.invitation.status !== "APPROVED") {
      return NextResponse.json(
        {
          success: false,
          result: "LOCKED",
          message: "Entrance scanner is locked. This wedding invitation is in draft mode pending payment verification and admin approval."
        },
        { status: 403 }
      );
    }

    if (guest.checkedIn) {
      return NextResponse.json({
        success: false,
        result: "ALREADY_CHECKED_IN",
        message: `Already checked in at ${guest.checkedInAt ? new Date(guest.checkedInAt).toLocaleTimeString() : 'earlier'}.`,
        guest
      });
    }

    // Mark as checked in
    const updatedGuest = await prisma.guest.update({
      where: { id: guest.id },
      data: {
        checkedIn: true,
        checkedInAt: new Date()
      },
      include: {
        invitation: {
          select: {
            brideName: true,
            groomName: true,
            venueName: true
          }
        }
      }
    });

    return NextResponse.json({
      success: true,
      result: "SUCCESS",
      message: `Welcome, ${guest.name}! Ticket verified for ${guest.plusOnes} guest(s).`,
      guest: updatedGuest
    });
  } catch (error) {
    console.error("POST /api/guests/scan error:", error);
    return NextResponse.json({ error: "Failed to scan ticket" }, { status: 500 });
  }
}
