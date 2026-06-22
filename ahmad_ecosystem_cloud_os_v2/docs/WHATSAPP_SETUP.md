# WhatsApp API Setup

Opsi paling rapi: Meta WhatsApp Cloud API.

Butuh:

- Meta Business account
- WhatsApp Business app
- Phone Number ID
- Permanent access token
- Template message yang disetujui Meta untuk outbound follow up tertentu

Env:

- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`
- `WHATSAPP_VERIFY_TOKEN`

Endpoint:

- `POST /api/integrations/whatsapp/send`

Catatan: Untuk pesan outbound di luar 24 jam, biasanya perlu template message yang sudah disetujui. Starter ini memakai text message untuk fondasi adapter. Tambahkan template adapter jika sudah masuk produksi.
