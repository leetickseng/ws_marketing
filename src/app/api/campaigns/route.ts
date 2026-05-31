import { NextResponse } from "next/server";
import { headers } from "next/headers";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  const headersList = headers();
  const companyId = headersList.get("x-company-id");

  if (!companyId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const campaigns = await prisma.campaign.findMany({
    where: { companyId },
    include: {
      _count: {
        select: { contacts: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(campaigns);
}

export async function POST(request: Request) {
  const headersList = headers();
  const companyId = headersList.get("x-company-id");

  if (!companyId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { title, content, scheduledAt, contactIds, mediaUrl, mediaType } = await request.json();

    const campaign = await prisma.campaign.create({
      data: {
        title,
        content,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
        status: scheduledAt ? "SCHEDULED" : "DRAFT",
        mediaUrl,
        mediaType,
        companyId,
        contacts: {
          create: contactIds.map((id: string) => ({
            contact: { connect: { id } },
          })),
        },
      },
    });

    return NextResponse.json(campaign);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
