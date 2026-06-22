import { requireUser } from "@/lib/auth/guards";
import { rupiah } from "@/lib/utils/format";

export default async function AdminDashboard() {
  const { supabase } = await requireUser();
  const [{ count: leads }, { data: txs }, { count: projects }, { count: followups }] = await Promise.all([
    supabase.from("leads").select("id", { count: "exact", head: true }),
    supabase.from("transactions").select("amount, direction"),
    supabase.from("projects").select("id", { count: "exact", head: true }).not("status", "eq", "completed"),
    supabase.from("follow_ups").select("id", { count: "exact", head: true }).lte("due_at", new Date().toISOString()).is("done_at", null),
  ]);
  const income = (txs || []).filter((x:any)=>x.direction==="income").reduce((a:number,b:any)=>a+(b.amount||0),0);
  const expense = (txs || []).filter((x:any)=>x.direction==="expense").reduce((a:number,b:any)=>a+(b.amount||0),0);
  return (
    <div>
      <div className="section-title"><div><div className="badge">Owner View</div><h2>Dashboard Pusat Komando</h2><p className="muted">Satu layar untuk melihat denyut seluruh ekosistem.</p></div></div>
      <div className="grid grid-4">
        <div className="card"><div className="muted">Lead total</div><div className="kpi">{leads || 0}</div></div>
        <div className="card"><div className="muted">Project aktif</div><div className="kpi">{projects || 0}</div></div>
        <div className="card"><div className="muted">Net cashflow</div><div className="kpi">{rupiah(income-expense)}</div></div>
        <div className="card"><div className="muted">Follow up due</div><div className="kpi">{followups || 0}</div></div>
      </div>
      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <div className="card"><h3>Command hari ini</h3><p className="muted">1. Follow up lead due. 2. Posting konten penawaran. 3. Update transaksi. 4. Simpan portofolio dari project selesai.</p></div>
        <div className="card"><h3>Decision filter</h3><p className="muted">Prioritaskan kerja yang paling dekat dengan uang masuk, memperkuat portofolio, atau membangun produk berulang.</p></div>
      </div>
    </div>
  );
}
