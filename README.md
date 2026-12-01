# ParagonCorp ESG Website

Situs statis (HTML, CSS, JavaScript tanpa build). Lima halaman memakai routing hash: `#home`, `#about`, `#esg`, `#projects`, `#contact`.

## Struktur
- `index.html` kerangka halaman dan formulir tersembunyi untuk Netlify Forms
- `css/style.css` gaya dan warna (variabel di `:root`)
- `js/data.js` **seluruh konten** (statistik, pilar ESG, proyek, sumber)
- `js/app.js` render halaman, navigasi, filter, formulir
- `assets/` foto, logo, dan PDF ESG Report

## Memperbarui konten
- Foto proyek: tambahkan URL gambar sebagai elemen ke-5 tiap proyek di `D.projects`, contoh `'assets/mangrove.jpg'`.
- Teks bertanda `[DATA BELUM TERSEDIA]` (alamat, email, telepon, media sosial, PDF ESG Report) ada di `js/app.js` (halaman Contact dan ESG Report). Isi sesuai data resmi.
- Tombol unduh ESG Report: ganti `href="#esg"` pada elemen `#dl` di `js/app.js` menjadi `assets/esg-report.pdf` dan hapus handler `alert`.

## Deploy
- **Netlify:** hubungkan repositori GitHub (build command kosong, publish directory `.`) atau seret folder ini ke Netlify Drop. Formulir kontak otomatis terdaftar di Netlify Forms (menu Forms). Aktifkan notifikasi email di Site settings > Forms.
- **GitHub Pages:** bisa dipakai untuk halaman, tetapi formulir kontak tidak akan berfungsi (hanya Netlify).

Konten bersumber dari dokumen ESG Report PT Paragon Technology and Innovation.
