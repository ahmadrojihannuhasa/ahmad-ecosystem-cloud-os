import { ECOSYSTEM_BRANDS } from "@/lib/constants";

export default function StrategyPage() {
  return <div><div className="section-title"><div><div className="badge">Market Command</div><h2>Strategi Market & Offer Ladder</h2></div></div>
    <div className="grid grid-2">{ECOSYSTEM_BRANDS.map(b=><div className="card" key={b.slug}><h3>{b.name}</h3><p className="muted">Fokus: {b.focus}</p><ol><li>Entry: konten edukasi / konsultasi ringan</li><li>Core: jasa utama sesuai brand</li><li>Premium: paket full service / event / mentoring</li><li>Repeat: langganan, kelas, produk digital, follow up klien lama</li></ol></div>)}</div>
  </div>
}
