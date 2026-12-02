# Hasya Dafhin's Data Portfolio

Website portofolio satu halaman (Astro + CSS biasa) bergaya komik minimalis hitam–ivory. Semua isi diatur dari satu file, jadi bisa dipakai ulang tanpa mengubah desain.

## Menjalankan di komputer

Butuh Node.js 18 atau lebih baru.

```bash
npm install        # sekali saja
npm run dev        # buka alamat yang muncul di terminal
npm run build      # build produksi ke dist/
npm run preview    # cek hasil build
```

Alamat lokalnya `http://localhost:4321/portfolio/` (mengikuti `base` di `astro.config.mjs`).

## Mengisi konten

Semua teks dan link ada di [`src/data/content.ts`](src/data/content.ts). Ganti setiap nilai berawalan `YOUR_...`.

| Bagian | Isi |
| --- | --- |
| `profile` | Nama, peran, deskripsi diri, path foto, teks alt foto |
| `projects` | Judul, kategori, tools, penjelasan 2–4 kalimat, gambar, `githubUrl`, `demoUrl` (opsional), `featured` |
| `contacts` | Email (`mailto:...`), LinkedIn, Instagram, GitHub: `value` adalah teks yang tampil, `href` adalah link-nya |
| `ui` | Label tombol, judul section, dan kalimat pembuka Contact |

Catatan:
- Project dengan `featured: true` tampil selebar 2 kolom dengan label "Featured".
- Tombol `Live Demo` hanya muncul bila `demoUrl` diisi.
- Semua link GitHub/Live Demo/media sosial terbuka di tab baru.

## Mengganti gambar

1. Simpan file ke `public/images/`:
   - Foto diri **persegi (1:1)**, misalnya `public/images/photo.jpg` (disarankan ±800×800 px).
   - Screenshot project rasio **16:10**, misalnya `public/images/projects/olist.png` (disarankan ±1600×1000 px, bagian atas gambar yang paling terlihat).
2. Ubah path di `content.ts`, **tanpa garis miring di depan**, contoh `"images/photo.jpg"`.
3. Hapus file `*-placeholder.svg` bila sudah tidak dipakai.

Kompres gambar dulu (misalnya lewat squoosh.app) agar halaman tetap cepat di HP.

## Deploy ke GitHub Pages

1. Buat repository **publik** di GitHub.
2. Di [`astro.config.mjs`](astro.config.mjs), atur:
   - `site: "https://USERNAME.github.io"`
   - `base: "/NAMA-REPO"` (pakai `"/"` jika nama repo `USERNAME.github.io`)
3. Push ke branch `main`.
4. Di GitHub: **Settings → Pages → Source: GitHub Actions**.
5. Workflow `.github/workflows/deploy.yml` akan membangun dan menerbitkan situs otomatis setiap push ke `main`.

## Struktur

```
public/images/          foto & screenshot
src/data/content.ts     SEMUA isi teks dan link
src/components/         Navbar, Hero, Projects, ProjectCard, Contact, ContactLink, Icon
src/styles/global.css   token warna, font, tombol, tag
src/pages/index.astro   susunan halaman + footer
```
