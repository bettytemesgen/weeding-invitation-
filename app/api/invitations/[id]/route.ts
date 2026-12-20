import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const invitation = await prisma.invitation.findUnique({
      where: { id },
      include: {
        guests: {
          orderBy: { createdAt: "desc" }
        },
        emailLogs: {
          orderBy: { sentAt: "desc" }
        }
      }
    });

    if (!invitation) {
      return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
    }

    return NextResponse.json(invitation);
  } catch (error) {
    console.error("GET /api/invitations/[id] error:", error);
    return NextResponse.json({ error: "Failed to fetch invitation" }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const allowedFields = [
      "status",
      "templateId",
      "brideName",
      "groomName",
      "weddingDate",
      "weddingTime",
      "venueName",
      "venueAddress",
      "googleMapsUrl",
      "heroImageUrl",
      "loveStory",
      "customMessage",
      "dressCode",
      "dressCodeColors",
      "contactEmail",
      "contactPhone",
      "cardImageUrl",
      "paymentStatus",
      "paymentAmount",
      "paymentScreenshotUrl"
    ];

    const dataToUpdate: Record<string, any> = {};
    for (const key of allowedFields) {
      if (body[key] !== undefined) {
        if (key === "paymentAmount") {
          dataToUpdate[key] = parseFloat(body[key]) || 1500;
        } else {
          dataToUpdate[key] = body[key];
        }
      }
    }

    const updated = await prisma.invitation.update({
      where: { id },
      data: dataToUpdate
    });

    if (body.paymentScreenshotUrl) {
      try {
        await prisma.$executeRawUnsafe(
          `UPDATE Invitation SET paymentScreenshotUrl = ? WHERE id = ?`,
          body.paymentScreenshotUrl,
          id
        );
      } catch (dbErr) {
        console.error("Failed to update paymentScreenshotUrl in SQLite:", dbErr);
      }
    }

    return NextResponse.json({
      ...updated,
      paymentScreenshotUrl: body.paymentScreenshotUrl || (updated as any).paymentScreenshotUrl
    });
  } catch (error) {
    console.error("PUT /api/invitations/[id] error:", error);
    return NextResponse.json({ error: "Failed to update invitation" }, { status: 500 });
  }
}
