import { NextResponse } from "next/server";
import { headers } from "next/headers";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  const headersList = headers();
  const companyId = headersList.get("x-company-id");

  if (!companyId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const tag = searchParams.get("tag") || "";

  const contacts = await prisma.contact.findMany({
    where: {
      companyId,
      OR: [
        { name: { contains: search, mode: "insensitive" } },
        { phone: { contains: search } },
      ],
      tags: tag ? { some: { name: tag } } : undefined,
    },
    include: {
      tags: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(contacts);
}

export async function POST(request: Request) {
  const headersList = headers();
  const companyId = headersList.get("x-company-id");

  if (!companyId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { name, phone, email, tags } = await request.json();

    const contact = await prisma.contact.create({
      data: {
        name,
        phone,
        email,
        companyId,
        tags: {
          connectOrCreate: tags?.map((tagName: string) => ({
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
      include: {
        tags: true,
      },
    });

    return NextResponse.json(contact);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
