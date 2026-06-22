import { NextResponse } from "next/server";
import { createGoogleCalendarEvent } from "@/lib/integrations/google";

export async function POST(req: Request) {
  const input = await req.json();
  const result = await createGoogleCalendarEvent({
    summary: input.title,
    location: input.location,
    description: input.description,
    start: { dateTime: input.start_at, timeZone: "Asia/Jakarta" },
    end: { dateTime: input.end_at, timeZone: "Asia/Jakarta" },
  });
  return NextResponse.json({ ok: true, result });
}
