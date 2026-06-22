import { NextResponse } from "next/server";
import { z } from "zod";
import { createServiceClient } from "@/lib/supabase/service";

const Schema = z.object({
  org_id: z.string().uuid(), client_id: z.string().uuid(), brand_slug: z.string(), due_date: z.string(),
  items: z.array(z.object({ description: z.string(), qty: z.number(), price: z.number() })).min(1)
});
export async function POST(req: Request) {
  const input = Schema.parse(await req.json());
  const total = input.items.reduce((a,b)=>a+b.qty*b.price,0);
  const supabase = createServiceClient();
  const invoiceNo = `INV-${new Date().toISOString().slice(0,10).replaceAll("-","")}-${Math.floor(Math.random()*9000+1000)}`;
  const { data: invoice, error } = await supabase.from("invoices").insert({ org_id: input.org_id, client_id: input.client_id, brand_slug: input.brand_slug, invoice_no: invoiceNo, due_date: input.due_date, subtotal: total, total, status: "draft" }).select("id, invoice_no").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  await supabase.from("invoice_items").insert(input.items.map(item => ({ invoice_id: invoice.id, ...item, total: item.qty * item.price })));
  return NextResponse.json({ ok: true, invoice });
}
