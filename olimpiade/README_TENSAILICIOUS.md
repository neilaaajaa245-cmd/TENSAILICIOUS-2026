# 🌲 TENSAILICIOUS 2026 - Website Resmi

**Tema: Magical Forest (Hutan Magis)**

Website resmi TENSAILICIOUS 2026, sebuah kompetisi akademik dan non-akademik dua tingkat yang menggabungkan Tensai 15th (akademik) dan Tenlicious 12th (talenta/non-akademik).

## 📋 Struktur Proyek

```
olimpiade/
├── index.html              # 🏠 Halaman Utama - Gerbang Masuk Hutan
├── tensai.html             # 📚 TENSAI 15th - Perpustakaan Kuno (Akademik)
├── tenlicious.html         # 🎨 TENLICIOUS 12th - Tanah Lapang Kreativitas (Non-Akademik)
├── schedule.html           # 🗺️ Jadwal & Lokasi - Peta Mistis
├── register.html           # 📝 Registrasi - Altar Sumpah
├── test-form.html          # 🧪 Testing Form (untuk verifikasi)
├── css/
│   └── styles.css          # Stylesheet utama dengan tema Magical Forest
├── js/
│   └── script.js           # JavaScript interaktif (form, navigasi, animasi)
├── assets/                 # Folder untuk gambar dan media (opsional)
└── README.md               # File dokumentasi ini
```

## 🎨 Tema Magical Forest

### 🎭 Konsep Tema
Setiap halaman memiliki narasi metaforis yang terintegrasi dengan desain:

| Halaman | Tema | Deskripsi |
|---------|------|-----------|
| **index.html** | Gerbang Masuk Hutan | Pintu masuk ke petualangan, menampilkan overview kompetisi |
| **tensai.html** | Perpustakaan Kuno | Penempatan kompetisi akademik di tengah buku-buku pengetahuan |
| **tenlicious.html** | Tanah Lapang Kreativitas | Ruang terbuka untuk talenta non-akademik |
| **schedule.html** | Peta Mistis | Informasi lokasi dan jadwal pada peta magis |
| **register.html** | Altar Sumpah | 3-ritual pendaftaran dengan pembayaran |

### 🎨 Palet Warna

```css
--emerald-dark: #0d4b35    /* Hijau Zamrud Gelap */
--emerald-light: #3fb983   /* Hijau Zamrud Terang */
--purple-night: #2d1b4e    /* Ungu Malam Mistis */
--gold-magic: #d4af37      /* Emas Magis */
--text-dark: #1a1a1a       /* Teks Gelap */
--bg-light: #f5f5f0        /* Latar Terang */
```

### ✨ Elemen Visual

- **Glowing Effects**: Efek bercahaya emas pada elemen interaktif
- **Smooth Animations**: Transisi halus dengan durasi 0.3s
- **Rune Symbols**: Simbol mistis di header dan footer
- **Stone Texture**: Tekstur batu kuno untuk elemen utama

## 🏆 Kompetisi

### TENSAI 15th (Akademik)

#### SMA/MA Tingkat Nasional (Rp 75,000)
- Astronomi
- Artificial Intelligence
- Biologi
- Fisika
- Geografi
- Informatika (Komputer)
- Kebumian
- Ekonomi Nasional
- Kimia Nasional
- Matematika Nasional

#### SMA/MA Tingkat Internasional ($10 USD)
- Ekonomi Internasional
- Kimia Internasional
- Matematika Internasional

#### SMP/MTs Tingkat Provinsi - Sumatera Barat (Rp 70,000)
- IPA (Sains)
- IPS
- Matematika

#### SD/MI Tingkat Kota - Padang (Rp 60,000)
- IPA (Sains)
- IPS
- Matematika

### TENLICIOUS 12th (Non-Akademik)

#### SMA/MA Tingkat Nasional (Rp 75,000)
- Pendidikan Agama Islam (PAI)

#### SMA/MA Tingkat Provinsi - Sumatera Barat (Rp 70,000)
- Adzan & Khutbah
- Musabaqah Hafidz Al-Qur'an (MHQ)
- Musabaqah Syarhil Qur'an (MSQ)
- English Speech
- News Anchor
- Poetry
- E-Poster

#### SMP/MTs Tingkat Provinsi (Rp 70,000)
- Quranic Recitation
- Quranic Interpretation
- Islamic Studies
- Story Telling

## 📅 Jadwal & Lokasi

- **Tanggal**: Kamis-Sabtu, 29-31 Januari 2026
- **Lokasi**: SMA Negeri 10 Padang (Jantung Hutan)
- **Format**:
  - **Online**: Untuk peserta dari luar Sumatera Barat
  - **Offline**: Untuk peserta dari dalam Sumatera Barat

## 💳 Metode Pembayaran

### Untuk Kompetisi Nasional & Provinsi
- **Transfer Bank**: Bank Mandiri (1230001234567)
- **QRIS / Dompet Digital**: Tersedia di form registrasi

### Untuk Kompetisi Internasional
- **PayPal**: Terkoneksi dengan form registrasi
- **Kartu Kredit**: Melalui gateway pembayaran internasional

## 🛠️ Fitur Website

### 1. Registrasi Multi-Step (3 Ritual)

**Ritual 1: Memilih Quest**
- Pilih jenjang pendidikan (SMA/MA, SMP/MTs, SD/MI)
- Pilih olimpiade (TENSAI 15th atau TENLICIOUS 12th)
- Pilih kategori lomba (dynamically loaded)
- Pilih tingkat kompetisi
- **Harga otomatis ditampilkan** berdasarkan pilihan

**Ritual 2: Mengukir Nama**
- Isi data pribadi: nama, tanggal lahir, jenis kelamin
- Isi data sekolah: nama, kelas
- Isi data kontak: email, telepon
- Isi data wali & alamat lengkap
- Validasi semua field

**Ritual 3: Memberikan Persembahan**
- Ringkasan data pendaftaran
- Pilih metode pembayaran
- Setujui syarat & ketentuan
- Submit untuk mendapatkan nomor peserta

### 2. Form Dinamis
- **Kategori Lomba Dinamis**: Berubah berdasarkan jenjang dan olimpiade yang dipilih
- **Harga Otomatis**: Ditampilkan real-time sesuai kompetisi yang dipilih
- **Validasi Real-time**: Pengecekan email, telepon, dan field wajib

### 3. Navigasi Responsif
- Sticky navbar dengan links ke semua halaman
- Indikator progress pada form registrasi
- Smooth scrolling antar bagian

## 🚀 Panduan Penggunaan

### Membuka Website

1. **Lokal Development** (menggunakan Python):
```bash
cd olimpiade
python3 -m http.server 8000
# Buka http://localhost:8000
```

2. **Lokal Development** (menggunakan Node.js):
```bash
cd olimpiade
npx http-server -p 8000
# Buka http://localhost:8000
```

3. **Langsung dari File**:
- Buka `index.html` di browser (tanpa server)
- Catatan: Form mungkin tidak berfungsi sempurna tanpa server

### Navigasi Halaman

- **Gerbang Masuk**: index.html - Overview kompetisi
- **TENSAI 15th**: tensai.html - Daftar kompetisi akademik
- **TENLICIOUS 12th**: tenlicious.html - Daftar kompetisi non-akademik
- **Jadwal & Lokasi**: schedule.html - Informasi event
- **Daftar Sekarang**: register.html - Form pendaftaran

## 🔧 Struktur JavaScript

### Data Structure
```javascript
competitionData = {
  tensai: {
    sma: {
      national: { subjects: [...], cost: 75000 },
      international: { subjects: [...], cost: 10 }
    },
    smp: { provincial: { subjects: [...], cost: 70000 } },
    sd: { city: { subjects: [...], cost: 60000 } }
  },
  tenlicious: { /* similar structure */ }
}
```

### Fungsi Utama

| Fungsi | Deskripsi |
|--------|-----------|
| `setupFormInteractions()` | Inisialisasi event listener form |
| `updateCompetitionAndSubjects()` | Update kategori berdasarkan pilihan |
| `updateCost()` | Hitung dan tampilkan biaya |
| `nextStep(step)` | Navigasi ke step berikutnya dengan validasi |
| `prevStep(step)` | Kembali ke step sebelumnya |
| `validateStep(step)` | Validasi field pada step tertentu |
| `submitRegistration()` | Submit form dan tampilkan nomor peserta |

## 🎯 Format Ujian

### Ujian Penyisihan
- **Tipe**: Multiple Choice (Pilihan Ganda)
- **Format**: Online
- **Durasi**: Disesuaikan per kategori

### Ujian Final
- **Tipe**: Essay / Isian Singkat
- **Format**: Online atau Offline (tergantung lokasi peserta)
- **Durasi**: Disesuaikan per kategori

## ⚙️ Konfigurasi

### Mengubah Biaya Kompetisi
Edit `js/script.js`, cari `competitionData`, ubah nilai `cost`:
```javascript
national: { cost: 75000, ... }  // Ubah nilai di sini
```

### Mengubah Kategori Kompetisi
Tambahkan atau hapus objek di dalam array `subjects`:
```javascript
subjects: [
  { id: 'astronomi', name: 'Astronomi' },
  // Tambah di sini
]
```

### Mengubah Tanggal & Lokasi
Edit `schedule.html`:
- **Tanggal**: Cari elemen yang menampilkan "29-31 Januari 2026"
- **Lokasi**: Cari "SMA Negeri 10 Padang"

## 📞 Kontak & Support

- **Email**: info@tensailicious.id
- **Telepon**: +62-XXX-XXX-XXXX
- **Website**: [tensailicious.id](https://tensailicious.id)

## 📝 Catatan Penting

1. **Konfirmasi Email**: Peserta akan menerima email konfirmasi berisi nomor peserta
2. **Deadline Pendaftaran**: 7 hari sebelum tanggal ujian
3. **Tidak Ada Pengembalian Dana**: Biaya pendaftaran tidak dapat dikembalikan setelah ujian penyisihan
4. **Link Akses Online**: Dikirim 2 hari sebelum ujian untuk peserta online

## 🔐 Privacy & Terms

- Semua data peserta dilindungi dengan baik
- Sesuai dengan peraturan GDPR dan regulasi Indonesia
- Lihat Syarat & Ketentuan di halaman registrasi

## 📦 Dependencies

Tidak ada dependency eksternal yang diperlukan!
- Murni HTML5, CSS3, dan Vanilla JavaScript
- Kompatibel dengan semua browser modern

## ✅ Browser Support

- Chrome/Edge (versi terbaru)
- Firefox (versi terbaru)
- Safari (versi terbaru)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Lisensi

© 2026 TENSAILICIOUS. Semua hak dilindungi.

---

**Dibuat dengan ❤️ untuk Pencari Pengetahuan di Hutan Magis**

*"Gerbang TENSAILICIOUS Terbuka! Petualangan Terbesar Pencari Pengetahuan Dimulai."*
