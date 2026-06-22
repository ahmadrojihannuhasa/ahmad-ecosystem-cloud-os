import { createClient } from "@/lib/supabase/server";

export default async function PortfolioPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("portfolio_items").select("*").eq("is_public", true).order("published_at", { ascending: false }).limit(24);
  return (
    <main className="hero">
      <div className="section-title"><div><div className="badge">Portfolio</div><h1>Karya dan bukti kerja</h1></div></div>
      {!data?.length && <div className="notice">Belum ada portofolio publik. Isi dari admin → Portfolio.</div>}
      <div className="grid grid-3">
        {data?.map((item: any) => (
          <article className="card" key={item.id}>
            <div className="badge">{item.brand_slug}</div>
            <h3>{item.title}</h3>
            <p className="muted">{item.description}</p>
            {item.public_url && <a className="btn" href={item.public_url} target="_blank">Buka karya</a>}
          </article>
        ))}
      </div>
    </main>
  );
}
