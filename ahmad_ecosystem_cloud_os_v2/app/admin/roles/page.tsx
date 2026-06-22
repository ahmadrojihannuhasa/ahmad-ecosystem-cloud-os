import { ADMIN_ROLES } from "@/lib/constants";
export default function RolesPage() {
  return <div><div className="section-title"><div><div className="badge">Team Access</div><h2>Role Admin</h2></div></div>
  <div className="grid grid-3">{ADMIN_ROLES.map(r=><div className="card" key={r}><h3>{r}</h3><p className="muted">Akses disetel lewat tabel memberships dan RLS Supabase.</p></div>)}</div></div>
}
