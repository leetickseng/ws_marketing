import prisma from '../src/lib/prisma';
import { hashPassword } from '../src/lib/password';

async function seed() {
  const hashedPassword = await hashPassword('admin123');

  // Clean database
  await prisma.campaignContact.deleteMany({});
  await prisma.messageLog.deleteMany({});
  await prisma.campaign.deleteMany({});
  await prisma.contact.deleteMany({});
  await prisma.tag.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.setting.deleteMany({});
  await prisma.company.deleteMany({});

  const company = await prisma.company.create({
    data: {
      name: 'Test Company',
      users: {
        create: {
          email: 'admin@test.com',
          password: hashedPassword,
          name: 'Admin User',
          role: 'ADMIN',
        }
      },
      settings: {
        create: {
          whatsappApiUrl: 'https://api.evolution.com',
          whatsappApiKey: 'test-api-key',
          whatsappInstance: 'test-instance',
        }
      }
    }
  });

  console.log('Seeded company:', company.name);
}

seed()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
