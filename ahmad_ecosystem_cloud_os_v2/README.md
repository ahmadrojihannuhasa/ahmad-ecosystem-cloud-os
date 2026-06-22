# Ahmad Ecosystem Control OS V2 — Cloud Starter

Website integratif untuk seluruh ekosistem Ahmad:

- Website publik calon klien
- Login admin
- Database cloud Supabase/Postgres
- Sync HP-laptop lewat akun login
- Form client otomatis masuk CRM
- Finance per brand
- Invoice otomatis
- Reminder follow up
- Google Sheet append
- Google Calendar create event
- WhatsApp Cloud API adapter
- Portfolio publik
- Role admin: owner, finance, sales, content, event, production

## Stack

- Next.js App Router
- Supabase Auth + Postgres + RLS
- Vercel deploy + Cron Jobs
- Google Calendar API
- Google Sheets API
- Meta WhatsApp Cloud API adapter

## Setup cepat

1. Buat project Supabase.
2. Jalankan `supabase/schema.sql` di SQL Editor.
3. Deploy project ke Vercel atau jalankan lokal.
4. Isi environment variables dari `.env.example`.
5. Buat user admin pertama lewat halaman `/login`.
6. Di Supabase SQL Editor, jadikan user tersebut owner:

```sql
insert into memberships(org_id, user_id, role)
select o.id, u.id, 'owner'
from organizations o, auth.users u
where o.slug = 'ahmad-creative-ecosystem'
and u.email = 'EMAIL_ADMIN_KAMU';
```

## Jalur deploy online

- Push project ke GitHub.
- Import ke Vercel.
- Tambahkan env variables.
- Deploy.
- Sambungkan domain di Vercel Project Settings → Domains.

## Struktur modul

- `/` website publik
- `/booking` form calon klien → masuk CRM
- `/portfolio` portofolio publik
- `/admin` pusat kontrol
- `/admin/crm` lead & sales pipeline
- `/admin/finance` uang masuk-keluar per brand
- `/admin/events` event manager Vianada
- `/admin/content` kalender konten
- `/admin/production` produksi musik
- `/admin/portfolio` database karya
- `/admin/invoices` invoice otomatis
- `/admin/strategy` strategi market & offer ladder
- `/admin/integrations` Google/WA/payment
- `/admin/roles` role admin

## Catatan penting

Ini starter project, bukan SaaS final. Integrasi Google dan WhatsApp sudah dibuatkan endpoint/adapternya, tetapi butuh kredensial resmi. Untuk transaksi otomatis, masih disiapkan mode manual dan placeholder Midtrans.
