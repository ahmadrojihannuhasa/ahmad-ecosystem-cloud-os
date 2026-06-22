export const ECOSYSTEM_BRANDS = [
  { slug: "soundkos", name: "Soundkos Production", type: "audio", focus: "Recording, aransemen, mixing, mastering, audio post" },
  { slug: "vianada", name: "Vianada Entertainment", type: "event", focus: "Live entertainment wedding, kafe, event komunitas" },
  { slug: "vianada-religi", name: "Vianada Religi / Nadva Ensemble", type: "religi", focus: "Hadroh modern, religi wedding, majelis" },
  { slug: "vianada-academy", name: "Vianada Academy", type: "education", focus: "Les keyboard, Ableton, home recording" },
  { slug: "sound-heaven", name: "Sound Heaven", type: "media", focus: "Ambient, sleep, meditation, new age music" },
  { slug: "soundblend", name: "Soundblend Coffee", type: "space", focus: "Coffee space, komunitas, live akustik" },
  { slug: "beranda-musik", name: "Beranda Musik", type: "media", focus: "Media, dokumentasi, publikasi, label kecil" },
  { slug: "digital-products", name: "Produk Digital", type: "digital", focus: "Ebook, template, prompt pack, modul kelas" }
] as const;

export const ADMIN_ROLES = ["owner", "finance", "sales", "content", "event", "production"] as const;

export const PIPELINE_STAGES = [
  "new_lead", "qualified", "offered", "negotiation", "dp_paid", "in_progress", "revision", "completed", "paid", "archived", "lost"
] as const;
