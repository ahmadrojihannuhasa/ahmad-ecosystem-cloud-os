import { requireRole } from "@/lib/auth/guards";
import { rupiah } from "@/lib/utils/format";

export default async function FinancePage() {
  const { supabase } = await requireRole(["owner", "finance"]);
  const { data } = await supabase.from("transactions").select("*").order("happened_at", { ascending:false }).limit(100);
  const byBrand = new Map<string, {income:number, expense:number}>();
  data?.forEach((t:any)=>{ const row=byBrand.get(t.brand_slug)||{income:0,expense:0}; row[t.direction as "income"|"expense"] += t.amount||0; byBrand.set(t.brand_slug,row); });
  return <div><div className="section-title"><div><div className="badge">Finance</div><h2>Keuangan Per Brand</h2></div></div>
    <div className="grid grid-3">{Array.from(byBrand).map(([brand,v])=><div className="card" key={brand}><h3>{brand}</h3><p className="muted">Income {rupiah(v.income)}</p><p className="muted">Expense {rupiah(v.expense)}</p><div className="kpi">{rupiah(v.income-v.expense)}</div></div>)}</div>
    <div className="card" style={{marginTop:16}}><table className="table"><thead><tr><th>Tanggal</th><th>Brand</th><th>Arah</th><th>Jumlah</th><th>Catatan</th></tr></thead><tbody>{data?.map((t:any)=><tr key={t.id}><td>{new Date(t.happened_at).toLocaleDateString("id-ID")}</td><td>{t.brand_slug}</td><td>{t.direction}</td><td>{rupiah(t.amount)}</td><td>{t.note}</td></tr>)}</tbody></table></div>
  </div>
}
