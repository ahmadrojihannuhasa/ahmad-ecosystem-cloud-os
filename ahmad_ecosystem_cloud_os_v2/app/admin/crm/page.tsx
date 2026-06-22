import { requireRole } from "@/lib/auth/guards";
import { rupiah } from "@/lib/utils/format";

export default async function CRMPage() {
  const { supabase } = await requireRole(["owner", "sales", "production"]);
  const { data } = await supabase.from("leads").select("*, clients(name, phone), services(name)").order("created_at", { ascending:false }).limit(50);
  return <div><div className="section-title"><div><div className="badge">Sales</div><h2>CRM & Pipeline</h2></div></div>
    <div className="card"><table className="table"><thead><tr><th>Klien</th><th>Brand</th><th>Kebutuhan</th><th>Stage</th><th>Potensi</th><th>Next follow up</th></tr></thead><tbody>{data?.map((l:any)=><tr key={l.id}><td>{l.clients?.name}<br/><span className="muted">{l.clients?.phone}</span></td><td>{l.brand_slug}</td><td>{l.need_type}</td><td><span className="badge">{l.stage}</span></td><td>{rupiah(l.estimated_value)}</td><td>{l.next_follow_up_at ? new Date(l.next_follow_up_at).toLocaleString("id-ID") : "-"}</td></tr>)}</tbody></table></div>
  </div>;
}
