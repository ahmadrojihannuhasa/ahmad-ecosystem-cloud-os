"use client";
import { useState } from "react";
import { ECOSYSTEM_BRANDS } from "@/lib/constants";

export default function BookingPage() {
  const [status, setStatus] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Mengirim...");
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const res = await fetch("/api/client/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setStatus(res.ok ? "Masuk. Tim akan follow up lewat WA." : "Gagal mengirim. Coba lagi.");
    if (res.ok) e.currentTarget.reset();
  }
  return (
    <main className="hero">
      <div className="grid grid-2">
        <div>
          <div className="badge">Client Form</div>
          <h1>Booking / Konsultasi</h1>
          <p>Form ini otomatis masuk ke CRM admin: status lead baru, brand tujuan, kebutuhan, budget, dan kontak.</p>
        </div>
        <form className="card form" onSubmit={submit}>
          <input className="input" name="name" placeholder="Nama" required />
          <input className="input" name="phone" placeholder="Nomor WhatsApp" required />
          <select className="select" name="brand_slug" required>
            {ECOSYSTEM_BRANDS.map(b => <option key={b.slug} value={b.slug}>{b.name}</option>)}
          </select>
          <select className="select" name="need_type" required>
            <option value="audio_production">Produksi audio / mixing / aransemen</option>
            <option value="live_event">Booking band / religi / event</option>
            <option value="education">Kelas / les / mentoring</option>
            <option value="content_media">Konten / publikasi / media</option>
            <option value="digital_product">Produk digital</option>
          </select>
          <input className="input" name="budget" placeholder="Estimasi budget" />
          <textarea className="textarea" name="message" placeholder="Ceritakan kebutuhanmu" required />
          <button className="btn primary">Kirim ke CRM</button>
          <p className="muted">{status}</p>
        </form>
      </div>
    </main>
  );
}
