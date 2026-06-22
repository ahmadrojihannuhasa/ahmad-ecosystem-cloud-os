type SendWhatsAppInput = {
  to: string;
  text: string;
};

export async function sendWhatsAppText({ to, text }: SendWhatsAppInput) {
  if ((process.env.WHATSAPP_PROVIDER || "meta") !== "meta") {
    throw new Error("Only Meta Cloud API adapter is included in this starter. Add adapter for your provider here.");
  }
  const token = process.env.WHATSAPP_ACCESS_TOKEN!;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID!;
  const res = await fetch(`https://graph.facebook.com/v20.0/${phoneNumberId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "text",
      text: { preview_url: false, body: text },
    }),
  });
  if (!res.ok) throw new Error(`WhatsApp send error: ${await res.text()}`);
  return res.json();
}
