import { NextResponse } from "next/server";
import { appendGoogleSheet } from "@/lib/integrations/google";

export async function POST(req: Request) {
  const { values } = await req.json();
  const result = await appendGoogleSheet(values);
  return NextResponse.json({ ok: true, result });
}
