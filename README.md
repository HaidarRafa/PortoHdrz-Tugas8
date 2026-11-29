# Hirafa Library

Perpustakaan pribadi digital berbasis React: buku yang dimiliki, sudah dibaca, dan wishlist. Data buku dari Open Library; status, rating, catatan, dan kutipan disimpan lokal.

## Demo

`tugas8.hirafa.web.id`

## Fitur

- Jelajah buku Open Library: pencarian, filter topik, pengurutan, dan pagination.
- Detail buku: sampul, sinopsis, status `wishlist`/`dimiliki`/`dibaca`, rating personal, tanggal selesai, tokoh favorit, catatan, ciri khas, dan kutipan.
- Koleksi: daftar buku lokal dengan filter status dan pengurutan.
- Catatan: tab **Catatan** dan **Kutipan** dengan pencarian sederhana.
- Jumlah buku dan catatan ditampilkan di header dan dashboard.
- Data tersimpan di `localStorage` dengan kunci `hirafa-library:v1`; tiga buku contoh awal berstatus `dibaca`.

## Stack

React · Vite · React Router · CSS · Open Library API

## Perintah

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deploy

Vercel dengan SPA rewrite melalui `vercel.json`, sehingga refresh pada rute seperti `/buku/OL24205033W` tetap membuka aplikasi.
