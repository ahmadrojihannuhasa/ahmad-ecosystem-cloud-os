import { requireRole } from "@/lib/auth/guards";

export default async function ProductionPage() {
  const { supabase } = await requireRole(["owner", "production"]);
  const { data } = await supabase.from("music_projects").select("*").order("created_at", { ascending:false }).limit(100);
  return <div><div className="section-title"><div><div className="badge">Studio</div><h2>Music Production Hub</h2></div></div>
    <div className="grid grid-2">{data?.map((p:any)=><div className="card" key={p.id}><h3>{p.title}</h3><p className="muted">{p.genre} · {p.status}</p><p>{p.brief}</p></div>)}</div>
  </div>
}
