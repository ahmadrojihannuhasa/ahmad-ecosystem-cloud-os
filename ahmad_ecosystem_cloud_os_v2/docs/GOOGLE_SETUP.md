# Google Sheets & Calendar Setup

1. Buat Google Cloud Project.
2. Aktifkan Google Sheets API dan Google Calendar API.
3. Buat Service Account.
4. Download JSON key.
5. Copy `client_email` ke `GOOGLE_CLIENT_EMAIL`.
6. Copy `private_key` ke `GOOGLE_PRIVATE_KEY`.
7. Share Google Sheet dan Google Calendar ke email service account.
8. Masukkan ID spreadsheet ke `GOOGLE_SHEETS_ID`.
9. Masukkan ID calendar ke `GOOGLE_CALENDAR_ID`.

Endpoint:

- `POST /api/integrations/google/sheets/append`
- `POST /api/integrations/google/calendar/create-event`
