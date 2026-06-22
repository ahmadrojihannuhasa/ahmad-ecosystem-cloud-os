import Link from "next/link";
import { ECOSYSTEM_BRANDS } from "@/lib/constants";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="badge">Ahmad Creative Ecosystem</div>
        <h1>Satu pintu untuk audio, live music, religi, kelas, media, dan produk kreatif.</h1>
        <p>
          Website publik untuk calon klien dan pusat kontrol internal untuk mengelola CRM, transaksi, invoice,
          portofolio, konten, event, produksi musik, dan strategi market semua lini ekosistem.
        </p>
        <div className="row" style={{ marginTop: 24 }}>
          <Link className="btn primary" href="/booking">Konsultasi / Booking</Link>
          <Link className="btn" href="/portfolio">Lihat Portofolio</Link>
          <Link className="btn ghost" href="/admin">Masuk Admin</Link>
        </div>
      </section>
      <section className="hero" style={{ paddingTop: 0 }}>
        <div className="grid grid-4">
          {ECOSYSTEM_BRANDS.map((b) => (
            <div className="card" key={b.slug}>
              <div className="badge">{b.type}</div>
              <h3>{b.name}</h3>
              <p className="muted">{b.focus}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
