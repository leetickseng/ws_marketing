import prisma from "@/lib/prisma";
import { parse } from "csv-parse/sync";

export class ContactService {
  static async validatePhone(phone: string): Promise<boolean> {
    // Basic WhatsApp phone validation (numeric, min 10 digits)
    const phoneRegex = /^[0-9]{10,15}$/;
    return phoneRegex.test(phone.replace(/\D/g, ""));
  }

  static async importFromCSV(companyId: string, csvContent: string) {
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
    });

    const results = {
      success: 0,
      failed: 0,
      errors: [] as string[],
    };

    for (const record of records) {
      const { name, phone, email, tags } = record;

      if (!phone || !(await this.validatePhone(phone))) {
        results.failed++;
        results.errors.push(`Invalid phone number: ${phone}`);
        continue;
      }

      try {
        const tagList = tags ? tags.split(",").map((t: string) => t.trim()) : [];

        await prisma.contact.upsert({
          where: {
            phone_companyId: {
              phone,
              companyId,
            },
          },
          update: {
            name,
            email,
            tags: {
              connectOrCreate: tagList.map((tagName: string) => ({
                where: {
                  name_companyId: {
                    name: tagName,
                    companyId,
                  },
                },
                create: {
                  name: tagName,
                  companyId,
                },
              })),
            },
          },
          create: {
            phone,
            name,
            email,
            companyId,
            tags: {
              connectOrCreate: tagList.map((tagName: string) => ({
                where: {
                  name_companyId: {
                    name: tagName,
                    companyId,
                  },
                },
                create: {
                  name: tagName,
                  companyId,
                },
              })),
            },
          },
        });
        results.success++;
      } catch (error: any) {
        results.failed++;
        results.errors.push(`Error importing ${phone}: ${error.message}`);
      }
    }

    return results;
  }
}
