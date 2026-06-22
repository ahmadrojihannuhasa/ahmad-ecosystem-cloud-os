import { NextResponse } from "next/server";
export async function GET(req: Request) {
  const secret = new URL(req.url).searchParams.get("secret") || req.headers.get("x-cron-secret");
  if (process.env.CRON_SECRET && secret !== process.env.CRON_SECRET) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json({ ok: true, message: "Slot untuk daily review automation. Sambungkan ke email/WA ringkasan harian di sini." });
}
