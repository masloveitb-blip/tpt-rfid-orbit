# Panduan Orbit (flipbook)

Flipbook interaktif berisi lima panduan **Orbit**, sistem peminjaman alat berbasis RFID di
Lab Fabrikasi Teknik Fisika ITB (TF4001 Tugas Perancangan Terintegrasi II, Kelompok 102):

- User Guide (Versi PC) dan User Guide (Versi HP), untuk peminjam
- Technical Guide (Versi PC) dan Technical Guide (Versi HP), untuk admin
- Installation Guide, untuk teknisi

Fitur pembaca: efek balik halaman, daftar isi, thumbnail, pencarian teks, zoom, putar otomatis,
suara balik halaman, bagikan dengan QR, dan layar penuh. Versi ini **hanya baca**: tidak ada
berkas PDF, dan klik kanan, seret gambar, Ctrl+S/P/U, serta cetak diblokir (`config.js`).

Demo aplikasi: https://tpt-rfid-demo.vercel.app/station

## Deploy di Vercel

Situs statis tanpa langkah build. Saat mengimpor repo di Vercel:

- Framework Preset: **Other**
- Build Command: kosong
- Output Directory: kosong (akar repo)

Setiap push ke `main` di-deploy ulang otomatis.

## Struktur

| Berkas | Isi |
|---|---|
| `index.html`, `app.js`, `gaya.css` | Rak buku dan pembaca |
| `config.js` | `pdf`, `shareBase`, `hanyaBaca` |
| `data.js` | Judul, daftar isi, teks per halaman (untuk pencarian), dan tautan di halaman |
| `halaman/<buku>/` | Gambar halaman (WebP 1000 px), sampul, lembar thumbnail |
| `lib/` | Cadangan lokal StPageFlip 2.0.7 dan qrcode-generator 1.4.4 (utamanya dimuat dari jsDelivr) |
| `aset/` | Logo Orbit dan font Poppins (SIL Open Font License, `aset/font/OFL.txt`) |

Isi `halaman/` dan `data.js` dibuat dari PDF panduan oleh skrip `siapkan_web.py` dan
`buat_flipbook.py` di folder kerja panduan (tidak termasuk di repo ini).

## Lisensi pihak ketiga

Lihat `lib/LICENSES.md` dan `aset/font/OFL.txt`.
