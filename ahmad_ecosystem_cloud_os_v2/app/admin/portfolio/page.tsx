import { requireRole } from "@/lib/auth/guards";

export default async function PortfolioAdminPage() {
  const { supabase } = await requireRole(["owner", "content", "production"]);
  const { data } = await supabase.from("portfolio_items").select("*").order("created_at", { ascending:false });
  return <div><div className="section-title"><div><div className="badge">Public Proof</div><h2>Database Portofolio</h2></div></div>
    <div className="grid grid-3">{data?.map((i:any)=><div className="card" key={i.id}><span className="badge">{i.is_public ? "public" : "private"}</span><h3>{i.title}</h3><p className="muted">{i.brand_slug}</p><p>{i.description}</p></div>)}</div>
  </div>
}
