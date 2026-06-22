import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/service";
import { sendWhatsAppText } from "@/lib/integrations/whatsapp";

export async function GET(req: Request) {
  const secret = new URL(req.url).searchParams.get("secret") || req.headers.get("x-cron-secret");
  if (process.env.CRON_SECRET && secret !== process.env.CRON_SECRET) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const supabase = createServiceClient();
  const { data } = await supabase.from("follow_ups").select("*, leads(clients(phone))").lte("due_at", new Date().toISOString()).is("done_at", null).limit(10);
  const sent: string[] = [];
  for (const f of data || []) {
    const phone = (f as any).leads?.clients?.phone;
    if (phone && f.message && process.env.WHATSAPP_ACCESS_TOKEN) {
      try { await sendWhatsAppText({ to: phone, text: f.message }); sent.push(f.id); } catch {}
    }
  }
  return NextResponse.json({ ok: true, due: data?.length || 0, sent });
}
