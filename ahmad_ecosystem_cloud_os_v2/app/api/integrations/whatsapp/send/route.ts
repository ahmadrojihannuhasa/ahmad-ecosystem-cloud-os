import { NextResponse } from "next/server";
import { sendWhatsAppText } from "@/lib/integrations/whatsapp";

export async function POST(req: Request) {
  const { to, text } = await req.json();
  const result = await sendWhatsAppText({ to, text });
  return NextResponse.json({ ok: true, result });
}
