import Link from "next/link";
import { requireUser } from "@/lib/auth/guards";

const nav = [
  ["/admin", "Dashboard"], ["/admin/crm", "CRM"], ["/admin/finance", "Finance"], ["/admin/events", "Events"], ["/admin/content", "Content"], ["/admin/production", "Production"], ["/admin/portfolio", "Portfolio"], ["/admin/invoices", "Invoices"], ["/admin/strategy", "Strategy"], ["/admin/integrations", "Integrations"], ["/admin/roles", "Roles"]
];
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireUser();
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="logo">Control OS</div>
        <div className="tag">Admin pusat komando: sales, finance, content, event, production.</div>
        <nav className="nav">{nav.map(([href,label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
