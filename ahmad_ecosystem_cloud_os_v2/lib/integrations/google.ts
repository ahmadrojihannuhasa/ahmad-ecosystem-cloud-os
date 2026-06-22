type GoogleJwtInput = {
  clientEmail: string;
  privateKey: string;
  scope: string;
};

// Minimal service-account OAuth helper.
// For production, you may replace this with google-auth-library.
export async function getGoogleAccessToken({ clientEmail, privateKey, scope }: GoogleJwtInput) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", typ: "JWT" };
  const claim = {
    iss: clientEmail,
    scope,
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  };

  const enc = (obj: unknown) => Buffer.from(JSON.stringify(obj)).toString("base64url");
  const unsigned = `${enc(header)}.${enc(claim)}`;
  const crypto = await import("crypto");
  const sign = crypto.createSign("RSA-SHA256");
  sign.update(unsigned);
  const signature = sign.sign(privateKey.replace(/\\n/g, "\n"), "base64url");
  const jwt = `${unsigned}.${signature}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt }),
  });
  if (!res.ok) throw new Error(`Google token error: ${await res.text()}`);
  const json = await res.json();
  return json.access_token as string;
}

export async function appendGoogleSheet(values: unknown[][]) {
  const token = await getGoogleAccessToken({
    clientEmail: process.env.GOOGLE_CLIENT_EMAIL!,
    privateKey: process.env.GOOGLE_PRIVATE_KEY!,
    scope: "https://www.googleapis.com/auth/spreadsheets",
  });
  const sheetId = process.env.GOOGLE_SHEETS_ID!;
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/CRM!A1:append?valueInputOption=USER_ENTERED`;
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ values }),
  });
  if (!res.ok) throw new Error(`Google Sheets append error: ${await res.text()}`);
  return res.json();
}

export async function createGoogleCalendarEvent(event: Record<string, unknown>) {
  const token = await getGoogleAccessToken({
    clientEmail: process.env.GOOGLE_CLIENT_EMAIL!,
    privateKey: process.env.GOOGLE_PRIVATE_KEY!,
    scope: "https://www.googleapis.com/auth/calendar.events",
  });
  const calendarId = encodeURIComponent(process.env.GOOGLE_CALENDAR_ID || "primary");
  const res = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(event),
  });
  if (!res.ok) throw new Error(`Google Calendar insert error: ${await res.text()}`);
  return res.json();
}
