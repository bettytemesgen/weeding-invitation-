import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getQrCodeImageUrl } from "@/lib/qr";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { action, cardImageUrl } = await req.json(); // action = "APPROVE" | "REJECT"

    const invitation = await prisma.invitation.findUnique({
      where: { id }
    });

    if (!invitation) {
      return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
    }

    const host = req.headers.get("host") || "localhost:3000";
    const protocol = host.includes("localhost") ? "http" : "https";
    const shareableUrl = `${protocol}://${host}/invitation/${invitation.id}`;
    const qrUrl = getQrCodeImageUrl(shareableUrl, 300);

    const newStatus = action === "APPROVE" ? "APPROVED" : "REJECTED";

    const updated = await prisma.invitation.update({
      where: { id },
      data: {
        status: newStatus,
        cardImageUrl: cardImageUrl || invitation.cardImageUrl || null
      }
    });

    if (action === "APPROVE") {
      const emailSubject = `🎉 Approved! Your Digital Wedding Invitation for ${invitation.brideName} & ${invitation.groomName} is Ready!`;
      const emailBody = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 12px; background-color: #ffffff;">
          <h2 style="color: #d97706; text-align: center;">Your Wedding Invitation is Approved & Live!</h2>
          <p>Dear <strong>${invitation.brideName} & ${invitation.groomName}</strong>,</p>
          <p>Great news! Our design team has reviewed and approved your digital wedding invitation card platform order.</p>
          
          <div style="background-color: #f8fafc; padding: 16px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #d97706;">
            <p style="margin: 4px 0;"><strong>Shareable Invitation Web Link:</strong></p>
            <p style="margin: 4px 0;"><a href="${shareableUrl}" target="_blank" style="color: #2563eb; font-weight: bold; word-break: break-all;">${shareableUrl}</a></p>
            <p style="margin: 12px 0 4px 0;"><strong>Guest Dashboard & Entrance Scanner:</strong></p>
            <p style="margin: 4px 0;"><a href="${shareableUrl}/dashboard" target="_blank" style="color: #059669; font-weight: bold;">Manage RSVPs & Guests</a></p>
          </div>

          <div style="text-align: center; margin: 24px 0;">
            <p><strong>Your Shareable Invitation QR Code:</strong></p>
            <img src="${qrUrl}" alt="Invitation QR Code" width="180" height="180" style="border: 1px solid #cbd5e1; padding: 8px; border-radius: 8px;" />
            <p style="font-size: 12px; color: #64748b;">(Guests can scan this QR code directly with their mobile phone cameras)</p>
          </div>

          <div style="background-color: #fffbeb; padding: 16px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; color: #92400e; font-size: 14px;"><strong>Attached:</strong> Digital High-Resolution Card (PNG/JPG). You can also download it anytime directly from your dashboard.</p>
          </div>

          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
          <p style="font-size: 12px; color: #94a3b8; text-align: center;">Wedding Digital Invitation Platform &copy; ${new Date().getFullYear()}</p>
        </div>
      `;

      await prisma.emailLog.create({
        data: {
          invitationId: invitation.id,
          recipientEmail: invitation.contactEmail,
          subject: emailSubject,
          bodyHtml: emailBody
        }
      });
    }

    return NextResponse.json({
      invitation: updated,
      message: action === "APPROVE" ? "Approved and customer email sent!" : "Order rejected."
    });
  } catch (error) {
    console.error("POST /api/invitations/[id]/approve error:", error);
    return NextResponse.json({ error: "Failed to process approval action" }, { status: 500 });
  }
}
