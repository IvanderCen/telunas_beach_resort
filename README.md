# Telunas Beach Resort Website

Website informasi dan simulasi pemesanan untuk **Telunas Beach Resort** (Pulau Telunas, Kepulauan Riau), dikembangkan menggunakan HTML, CSS, dan JavaScript murni tanpa framework. Proyek ini disusun oleh **Kelompok 1** untuk mata kuliah **Pemrograman Web**, Program Studi **Teknik Informatika**, **Universitas Maritim Raja Ali Haji (UMRAH)**.

## Anggota Tim — Kelompok 1

| No  | Nama                       |     NIM     |
| :-: | :------------------------- | :---------: |
|  1  | Pitri Adiantika            | 2501020056  |
|  2  | Ivander Cen                | 2501020052  |
|  3  | Shandy Arif Vhandane       | 2501020044  |
|  4  | M. Fatur Islami            | 2501020072  |
|  5  | Sandriza Herlingga Putra   | 2501020078  |
|  6  | Fikri Enggaransyah         | 2501020087  |
|  7  | Ramlan Leonardo Napitupulu | 25010200102 |

## Fitur Utama

- **Home (`index.html`)**: Hero dengan video latar belakang, bar cek ketersediaan (tanggal check-in, durasi malam, jumlah tamu) yang meneruskan data melalui URL query parameter, profil singkat resort, ringkasan kamar, banner kuliner, aktivitas harian, dan panduan perjalanan (_Getting Here_).
- **Overwater Bungalows (`bungalows.html`)**: Daftar tiga tipe kamar (_Overwater Room_, _Overwater Bungalow_, dan _3-Bedroom Bungalow_) lengkap dengan tarif dan kapasitas, dilengkapi filter kapasitas (_Semua_, _Hingga 5 tamu_, _Hingga 12 tamu_) serta tombol pesan langsung.
- **Activities (`activities.html`)**: Enam aktivitas harian (_Pottery_, _Shrimping_, _Deck Jumping_, _Sea Kayaking_, _Village Tour_, dan _Waterfall Hike_) dengan filter kategori yang mengubah tampilan antara grid kartu dan banner detail.
- **Dining (`dining.html`)**: Informasi pengalaman makan _family-style_ di aula makan atas air beserta tiga kategori menu utama (_Western & Asian_, _Fresh Seafood_, dan _Indonesian Favorites_).
- **Booking & Kalkulator Harga (`booking.html`)**: Pemilihan tipe kamar, tombol stepper jumlah malam (minimal 2 malam) dan tamu sesuai kapasitas kamar, perhitungan otomatis subtotal, pajak pemerintah 10%, service charge 9%, validasi formulir, serta opsi pengiriman data `POST JSON` ke backend.
- **Konfirmasi Pemesanan (`success.html`)**: Halaman umpan balik setelah permintaan booking berhasil dikirim.
- **Desain Responsif**: Menyesuaikan tata letak untuk layar desktop, tablet (`<= 900px`), dan ponsel (`<= 560px`).

## Teknologi yang Digunakan

- HTML5 (semantik & form)
- CSS3 (CSS Variables, Flexbox, Grid, Sticky Navigation & Summary, Media Queries)
- Vanilla JavaScript (DOM Manipulation, Event Delegation, `URLSearchParams`, `fetch` API)
- Google Fonts (`Playfair Display` & `Inter`)

## Struktur Proyek

```text
telunas_beach_resort/
├── index.html              # Halaman utama (Home)
├── bungalows.html          # Daftar kamar & filter kapasitas
├── activities.html         # Daftar aktivitas & filter kategori
├── dining.html             # Informasi kuliner
├── booking.html            # Formulir & kalkulator pemesanan
├── success.html            # Halaman konfirmasi booking
├── css/
│   ├── theme.css           # Variabel gambar, palet warna, tipografi & reset
│   ├── layout.css          # Navbar, judul section, header halaman & footer
│   ├── components.css      # Tombol, kartu, grid & filter pill
│   ├── pages.css           # Styling khusus tiap halaman & efek hover
│   └── responsive.css      # Aturan tampilan tablet & ponsel
├── js/
│   ├── config.js           # Konfigurasi global (pajak, service, min. malam) & helper
│   ├── layout.js           # Render otomatis navbar & footer
│   ├── home.js             # Aksi bar cek ketersediaan
│   ├── filter.js           # Fungsi filter pill reusable
│   ├── bungalows.js        # Logika filter & tombol pesan kamar
│   ├── activities.js       # Logika filter kategori aktivitas
│   └── booking.js          # Logika booking, kalkulasi harga & validasi
├── assets/
│   └── hero-video.mp4      # Video latar belakang bagian hero
└── README.md               # Dokumentasi proyek
```

## Cara Menjalankan Proyek

1. Clone repository atau ekstrak seluruh folder proyek:
   ```bash
   git clone [https://github.com/IvanderCen/telunas_beach_resort.git](https://github.com/IvanderCen/telunas_beach_resort.git)
   ```
2. Pastikan folder `css/`, `js/`, dan `assets/` (berisi `hero-video.mp4`) berada satu tingkat dengan file `.html`.
3. Buka `index.html` langsung di browser, atau jalankan menggunakan ekstensi **Live Server** di Visual Studio Code.
4. Pastikan perangkat terhubung ke internet saat membuka website agar gambar eksternal dan Google Fonts dapat dimuat.
5. _(Opsional)_ Untuk menghubungkan form booking ke server/API, isi properti `endpoint` di file `js/config.js`:
   ```js
   const CONFIG = {
     tax: 0.1,
     service: 0.09,
     minNights: 2,
     endpoint:
       "[https://contoh-endpoint-api-anda.com/booking](https://contoh-endpoint-api-anda.com/booking)",
   };
   ```

## Konfigurasi & Penyesuaian

- **Mengganti gambar**: Ubah variabel `--img-...` pada bagian atas file `css/theme.css`.
- **Mengubah pajak, service charge, atau minimal malam**: Sesuaikan objek `CONFIG` pada `js/config.js`.
- **Mengubah menu navigasi atau informasi kontak footer**: Edit `js/layout.js` (perubahan otomatis berlaku ke seluruh halaman).
