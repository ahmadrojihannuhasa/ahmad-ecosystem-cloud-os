export default function IntegrationsPage() {
  return <div><div className="section-title"><div><div className="badge">Automation</div><h2>Integrasi</h2><p className="muted">Hubungkan data ke Google Sheet, Calendar, WhatsApp API, dan payment provider.</p></div></div>
    <div className="grid grid-3">
      <div className="card"><h3>Google Sheets</h3><p className="muted">Lead, transaksi, invoice, dan event bisa di-append ke spreadsheet.</p><code>/api/integrations/google/sheets/append</code></div>
      <div className="card"><h3>Google Calendar</h3><p className="muted">Event Vianada dan deadline produksi bisa dibuat otomatis.</p><code>/api/integrations/google/calendar/create-event</code></div>
      <div className="card"><h3>WhatsApp API</h3><p className="muted">Follow up dan notifikasi menggunakan adapter Meta Cloud API.</p><code>/api/integrations/whatsapp/send</code></div>
    </div>
  </div>
}
