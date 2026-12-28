# Portofolio Soni

Website portofolio personal untuk memperkenalkan aktivitas sebagai pendidik Koding dan Kecerdasan Artifisial, kreator, serta pengembang solusi digital.

## Teknologi
- HTML5, CSS3, dan JavaScript murni.
- Data proyek terpisah di `projects.json`.
- Responsif, mode terang/gelap, dan filter kategori.
- SEO dasar, Open Graph, serta dukungan aksesibilitas.

## Struktur folder
```
.
├── index.html
├── projects.json
├── README.md
├── css/style.css
├── js/script.js
└── assets/
    ├── icons/favicon.svg
    └── images/og-cover.svg
```

## Menjalankan secara lokal
Buka folder ini di editor seperti Visual Studio Code, lalu jalankan dengan ekstensi Live Server atau server lokal lain. Jangan hanya membuka `index.html` lewat `file://`, karena browser dapat membatasi pembacaan `projects.json` melalui `fetch()`.

## Mengubah profil dan kontak
1. Edit teks profil dan layanan langsung di `index.html`.
2. Buka `js/script.js`, lalu ubah `CONFIG.email` ke alamat email profesional yang memang ingin dipublikasikan.
3. Tautan kontak tetap menggunakan alamat contoh sampai Anda menggantinya.

## Menambah atau mengubah proyek
Edit `projects.json`. Contoh struktur:
```json
{
  "id": "nama-proyek",
  "title": "Nama Proyek",
  "description": "Penjelasan singkat manfaat proyek.",
  "category": "edukasi",
  "categoryLabel": "Edukasi",
  "tags": ["Koding", "Web"],
  "status": "Dalam pengembangan",
  "icon": "✳",
  "detailUrl": "",
  "repoUrl": ""
}
```
Kategori yang tersedia untuk filter: `edukasi`, `website`, dan `aplikasi`. Isi `detailUrl` dan `repoUrl` jika tautan sudah siap. Jangan memasukkan data pribadi atau informasi pengguna yang tidak dimaksudkan untuk publik.

## Publikasi dengan GitHub Pages
1. Buka repository **Settings → Pages**.
2. Pada **Build and deployment**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Tunggu proses publikasi selesai. URL umumnya berbentuk `https://soniweru.github.io/portofolio/`.
5. Jika memakai domain sendiri, atur bagian **Custom domain** di halaman Pages.

## Panduan promosi setiap proyek
Sebelum mempromosikan proyek, siapkan tautan demo, tangkapan layar, manfaat utama, dan target pengguna.

**Contoh caption media sosial**
> Saya sedang mengembangkan [nama proyek], sebuah solusi digital untuk membantu [target pengguna] dalam [masalah/kebutuhan]. Tujuannya sederhana: membuat proses [aktivitas] menjadi lebih mudah dan efektif. Lihat detailnya: [tautan].

**Ide konten**
- Cerita masalah yang mendorong proyek dibuat.
- Cuplikan proses dan tampilan sebelum/sesudah.
- Fitur utama melalui video singkat atau carousel.
- Umpan balik pengguna dan pembaruan versi.

**Kata kunci SEO yang dapat disesuaikan**
- website portofolio pengembang web
- pembuatan website profil dan landing page
- media pembelajaran digital
- pembelajaran Koding dan Kecerdasan Artifisial
- aplikasi web sederhana untuk pendidikan

Sesuaikan kata kunci dengan isi dan tujuan proyek sebenarnya; hindari klaim fitur yang belum tersedia.

## Lisensi dan pemeliharaan
Silakan sesuaikan isi, identitas visual, dan data proyek. Periksa kembali tautan, alamat kontak, serta konten sebelum situs dipublikasikan.
