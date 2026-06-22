import { requireRole } from "@/lib/auth/guards";

export default async function EventsPage() {
  const { supabase } = await requireRole(["owner", "event", "sales"]);
  const { data } = await supabase.from("events").select("*").order("start_at", { ascending:false }).limit(50);
  return <div><div className="section-title"><div><div className="badge">Vianada</div><h2>Event Manager</h2></div></div>
    <div className="grid grid-2">{data?.map((e:any)=><div className="card" key={e.id}><h3>{e.title}</h3><p className="muted">{new Date(e.start_at).toLocaleString("id-ID")} - {e.location}</p><p>{e.status}</p></div>)}</div>
  </div>
}
