import { requireRole } from "@/lib/auth/guards";
import { rupiah } from "@/lib/utils/format";

export default async function InvoicesPage() {
  const { supabase } = await requireRole(["owner", "finance", "sales"]);
  const { data } = await supabase.from("invoices").select("*, clients(name)").order("created_at", { ascending:false });
  return <div><div className="section-title"><div><div className="badge">Transaction</div><h2>Invoice Otomatis</h2></div></div>
    <div className="card"><table className="table"><thead><tr><th>No</th><th>Klien</th><th>Status</th><th>Total</th><th>Due</th></tr></thead><tbody>{data?.map((i:any)=><tr key={i.id}><td>{i.invoice_no}</td><td>{i.clients?.name}</td><td>{i.status}</td><td>{rupiah(i.total)}</td><td>{i.due_date}</td></tr>)}</tbody></table></div>
  </div>
}
