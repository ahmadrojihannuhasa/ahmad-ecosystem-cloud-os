import { NextResponse } from "next/server";
import { z } from "zod";
import { createServiceClient } from "@/lib/supabase/service";

const Schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(5),
  brand_slug: z.string().min(2),
  need_type: z.string().min(2),
  budget: z.string().optional(),
  message: z.string().min(4),
});

export async function POST(req: Request) {
  const input = Schema.parse(await req.json());
  const supabase = createServiceClient();
  const { data: org } = await supabase.from("organizations").select("id").eq("slug", process.env.APP_ORG_SLUG || "ahmad-creative-ecosystem").single();
  if (!org) return NextResponse.json({ error: "Organization not seeded" }, { status: 500 });
  const { data: client, error: clientError } = await supabase.from("clients").upsert({ org_id: org.id, name: input.name, phone: input.phone }, { onConflict: "org_id,phone" }).select("id").single();
  if (clientError) return NextResponse.json({ error: clientError.message }, { status: 400 });
  const estimated = Number(String(input.budget || "").replace(/[^0-9]/g, "")) || null;
  const { data: lead, error } = await supabase.from("leads").insert({ org_id: org.id, client_id: client.id, brand_slug: input.brand_slug, need_type: input.need_type, source: "public_form", stage: "new_lead", estimated_value: estimated, notes: input.message }).select("id").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  await supabase.from("follow_ups").insert({ org_id: org.id, lead_id: lead.id, title: `Follow up ${input.name}`, channel: "whatsapp", due_at: new Date(Date.now()+1000*60*60*2).toISOString(), message: `Halo ${input.name}, terima kasih sudah menghubungi. Aku bantu cek kebutuhan ${input.need_type}.` });
  return NextResponse.json({ ok: true, lead_id: lead.id });
}
