# sincerelycats-site

Website Sincerely, Cats — **Cat Hotel & Trinkets**. Dibangun dengan Next.js (App Router), TypeScript, dan Tailwind CSS, siap di-deploy ke Vercel.

## Menjalankan di komputer

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Struktur

| Path | Isi |
| --- | --- |
| `src/lib/site.ts` | **Semua info bisnis**: nomor WhatsApp, Instagram, alamat, jam check-in, harga, fasilitas, syarat, dan kebijakan Cat Hotel. Edit di sini. |
| `src/lib/images.ts` | Daftar foto yang dipakai website (file ada di `src/assets/images`). |
| `src/app/page.tsx` | Beranda |
| `src/app/cat-hotel/page.tsx` | Halaman Cat Hotel (kamar, harga, fasilitas, syarat) |
| `src/app/trinkets/page.tsx` | Halaman "segera hadir" untuk Trinkets |
| `src/app/kontak/page.tsx` | Kontak |

Foto asli (`Asset foto & Video/`) tidak ikut di-commit karena ukurannya besar. Versi WebP yang sudah diperkecil disimpan di `src/assets/images`.

## Deploy ke Vercel

1. Push repo ini ke GitHub.
2. Di vercel.com → **Add New Project** → import `sincerelycats-site`.
3. Framework otomatis terdeteksi sebagai Next.js — klik **Deploy**.

Setiap push ke `main` akan otomatis ter-deploy.

## Ulasan

Ulasan di Beranda diisi manual di `reviews` pada `src/lib/site.ts` (tidak terupdate otomatis).

## Dua bahasa

Indonesia di `/`, Inggris di `/en`. Semua kalimat ada di `src/lib/content.ts`; angka dan kontak di `src/lib/site.ts`. Isi halaman ada di `src/views/`, file di `src/app/` hanya memanggilnya. Gambar preview Inggris (`src/app/(en)/en/opengraph-image.jpg`) memuat harga, jadi buat ulang jika harga berubah.
