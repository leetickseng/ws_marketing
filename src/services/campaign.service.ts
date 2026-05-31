import prisma from "@/lib/prisma";
import { WhatsAppService } from "./whatsapp.service";

export class CampaignService {
  static async processScheduledCampaigns() {
    const campaigns = await prisma.campaign.findMany({
      where: {
        status: "SCHEDULED",
        scheduledAt: {
          lte: new Date(),
        },
      },
      include: {
        company: {
          include: {
            settings: true,
          },
        },
        contacts: {
          where: {
            status: "PENDING",
          },
          include: {
            contact: true,
          },
        },
      },
    });

    for (const campaign of campaigns) {
      await this.runCampaign(campaign.id);
    }
  }

  static async runCampaign(campaignId: string) {
    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
      include: {
        company: {
          include: {
            settings: true,
          },
        },
        contacts: {
          where: {
            status: "PENDING",
          },
          include: {
            contact: true,
          },
        },
      },
    });

    if (!campaign || !campaign.company.settings) return;

    await prisma.campaign.update({
      where: { id: campaignId },
      data: { status: "SENDING" },
    });

    const settings = campaign.company.settings;
    if (!settings.whatsappApiUrl || !settings.whatsappApiKey || !settings.whatsappInstance) {
      await prisma.campaign.update({
        where: { id: campaignId },
        data: { status: "FAILED" },
      });
      return;
    }

    const options = {
      apiUrl: settings.whatsappApiUrl,
      apiKey: settings.whatsappApiKey,
      instance: settings.whatsappInstance,
    };

    let successCount = 0;
    let failCount = 0;

    for (const campaignContact of campaign.contacts) {
      try {
        // Send message
        if (campaign.mediaUrl && campaign.mediaType === "IMAGE") {
          await WhatsAppService.sendImage(
            campaignContact.contact.phone,
            campaign.mediaUrl,
            campaign.content,
            options
          );
        } else if (campaign.mediaUrl && campaign.mediaType === "DOCUMENT") {
          await WhatsAppService.sendDocument(
            campaignContact.contact.phone,
            campaign.mediaUrl,
            "Document",
            options
          );
        } else {
          await WhatsAppService.sendText(
            campaignContact.contact.phone,
            campaign.content,
            options
          );
        }

        await prisma.campaignContact.update({
          where: { id: campaignContact.id },
          data: {
            status: "SENT",
            sentAt: new Date(),
          },
        });

        await prisma.messageLog.create({
          data: {
            campaignId: campaign.id,
            phone: campaignContact.contact.phone,
            content: campaign.content,
            status: "SENT",
          },
        });

        successCount++;

        // Anti-ban delay (e.g., 2-5 seconds)
        await new Promise((resolve) => setTimeout(resolve, 2000));
      } catch (error: any) {
        console.error(`Failed to send to ${campaignContact.contact.phone}:`, error);
        await prisma.campaignContact.update({
          where: { id: campaignContact.id },
          data: {
            status: "FAILED",
            error: error.message,
          },
        });

        await prisma.messageLog.create({
          data: {
            campaignId: campaign.id,
            phone: campaignContact.contact.phone,
            content: campaign.content,
            status: "FAILED",
            error: error.message,
          },
        });

        failCount++;
      }
    }

    await prisma.campaign.update({
      where: { id: campaignId },
      data: {
        status: failCount === 0 ? "COMPLETED" : "FAILED",
      },
    });
  }
}
