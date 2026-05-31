import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { ContactService } from "@/services/contact.service";

export async function POST(request: Request) {
  const headersList = headers();
  const companyId = headersList.get("x-company-id");

  if (!companyId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { csv } = await request.json();
    const results = await ContactService.importFromCSV(companyId, csv);
    return NextResponse.json(results);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
