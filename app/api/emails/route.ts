import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const logs = await prisma.emailLog.findMany({
      orderBy: { sentAt: "desc" },
      include: {
        invitation: {
          select: {
            brideName: true,
            groomName: true,
            templateId: true
          }
        }
      }
    });
    return NextResponse.json(logs);
  } catch (error) {
    console.error("GET /api/emails error:", error);
    return NextResponse.json({ error: "Failed to fetch email logs" }, { status: 500 });
  }
}
