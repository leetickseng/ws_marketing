import { NextResponse } from "next/server";
import { headers } from "next/headers";
import prisma from "@/lib/prisma";
import { CampaignService } from "@/services/campaign.service";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const headersList = headers();
  const companyId = headersList.get("x-company-id");

  if (!companyId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Verify campaign belongs to company
    const campaign = await prisma.campaign.findFirst({
      where: {
        id: params.id,
        companyId,
      },
    });

    if (!campaign) {
      return NextResponse.json({ error: "Campaign not found" }, { status: 404 });
    }

    // In a real production app, this might be triggered by a background worker
    // For this implementation, we allow manual trigger or it can be called by a cron job
    CampaignService.runCampaign(params.id);

    return NextResponse.json({ success: true, message: "Campaign broadcast started" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
