import { NextResponse } from "next/server";
import { headers } from "next/headers";
import prisma from "@/lib/prisma";

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const headersList = headers();
  const companyId = headersList.get("x-company-id");

  if (!companyId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await prisma.contact.delete({
      where: {
        id: params.id,
        companyId,
      },
    });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const headersList = headers();
  const companyId = headersList.get("x-company-id");

  if (!companyId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { name, email, phone, tags } = await request.json();

    const contact = await prisma.contact.update({
      where: {
        id: params.id,
        companyId,
      },
      data: {
        name,
        email,
        phone,
        tags: tags ? {
          set: [], // Clear existing
          connectOrCreate: tags.map((tagName: string) => ({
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
        } : undefined,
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
