import { requireRole } from "@/lib/auth/guards";

export default async function ContentPage() {
  const { supabase } = await requireRole(["owner", "content"]);
  const { data } = await supabase.from("content_items").select("*").order("publish_at", { ascending:false }).limit(100);
  return <div><div className="section-title"><div><div className="badge">Content Engine</div><h2>Kalender Konten</h2></div></div>
    <div className="grid grid-3">{data?.map((c:any)=><div className="card" key={c.id}><span className="badge">{c.platform}</span><h3>{c.title}</h3><p className="muted">{c.brand_slug} · {c.status}</p><p>{c.caption}</p></div>)}</div>
  </div>
}
