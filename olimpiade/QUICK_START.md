# 🎯 QUICK START GUIDE - TENSAILICIOUS 2026

## 📂 File Penting

```
register.html      ← Form Registrasi (3 Ritual)
index.html         ← Halaman Utama
tensai.html        ← TENSAI 15th (Akademik)
tenlicious.html    ← TENLICIOUS 12th (Talenta)
schedule.html      ← Jadwal & Lokasi
css/styles.css     ← Styling Magical Forest
js/script.js       ← JavaScript Logic
PANDUAN_FORM.html  ← Dokumentasi lengkap (buka di browser)
```

## 🚀 Cara Membuka Website

### Option 1: Python HTTP Server
```bash
cd /workspaces/codespaces-blank/olimpiade
python3 -m http.server 8000
# Buka browser: http://localhost:8000
```

### Option 2: Node.js HTTP Server
```bash
cd /workspaces/codespaces-blank/olimpiade
npx http-server -p 8000
# Buka browser: http://localhost:8000
```

### Option 3: Langsung Buka File
- Klik kanan pada `index.html`
- Pilih "Open with Default Browser"

## 📝 Form Registrasi (register.html)

### Ritual 1: Memilih Quest ⚔️
1. Pilih Jenjang Pendidikan (SMA/MA, SMP/MTs, SD/MI)
2. Pilih Olimpiade (TENSAI 15th atau TENLICIOUS 12th)
3. Pilih Kategori Lomba (berubah dinamis)
4. Pilih Tingkat Kompetisi (Nasional/Internasional/Provinsi/Kota)
5. ✅ Harga otomatis ditampilkan
6. Klik "Lanjutkan →"

### Ritual 2: Mengukir Nama 📝
Isi semua field:
- Nama Lengkap
- Tanggal Lahir
- Jenis Kelamin
- Nama Sekolah/Madrasah
- Kelas/Tingkat
- Email (format: nama@domain.com)
- Nomor Telepon (minimal 10 digit)
- Nama Orangtua/Wali
- Alamat Lengkap

Validasi akan menampilkan error jika ada field yang tidak sesuai.

### Ritual 3: Memberikan Persembahan 💛
1. Lihat Ringkasan Data (otomatis terisi)
2. Pilih Metode Pembayaran:
   - Transfer Bank (untuk Nasional & Provinsi)
   - QRIS (untuk Nasional & Provinsi)
   - PayPal (untuk Internasional)
3. Centang "Saya setuju dengan Syarat & Ketentuan"
4. Klik "🕯️ IKRAR SUMPAH & BAYAR"
5. ✅ Dapatkan Nomor Peserta unik

## 💰 Biaya Pendaftaran

| Kompetisi | Jenjang | Tingkat | Harga |
|-----------|---------|---------|-------|
| TENSAI 15th | SMA/MA | Nasional | Rp 75,000 |
| TENSAI 15th | SMA/MA | Internasional | $10 USD |
| TENSAI 15th | SMP/MTs | Provinsi | Rp 70,000 |
| TENSAI 15th | SD/MI | Kota (Padang) | Rp 60,000 |
| TENLICIOUS 12th | SMA/MA | Nasional | Rp 75,000 |
| TENLICIOUS 12th | SMA/MA | Provinsi | Rp 70,000 |
| TENLICIOUS 12th | SMP/MTs | Provinsi | Rp 70,000 |

## 🏆 Kategori Kompetisi

### TENSAI 15th (Akademik)

**SMA/MA Nasional (10 kategori):**
- Astronomi, AI, Biologi, Fisika, Geografi, Informatika, Kebumian, Ekonomi, Kimia, Matematika

**SMA/MA Internasional (3 kategori):**
- Ekonomi, Kimia, Matematika

**SMP/MTs Provinsi (3 kategori):**
- IPA, IPS, Matematika

**SD/MI Kota (3 kategori):**
- IPA, IPS, Matematika

### TENLICIOUS 12th (Non-Akademik)

**SMA/MA Nasional (1 kategori):**
- Pendidikan Agama Islam (PAI)

**SMA/MA Provinsi (7 kategori):**
- Adzan & Khutbah, MHQ, MSQ, English Speech, News Anchor, Poetry, E-Poster

**SMP/MTs Provinsi (4 kategori):**
- Quranic Recitation, Quranic Interpretation, Islamic Studies, Story Telling

## 📅 Jadwal & Lokasi

- **Tanggal**: Kamis-Sabtu, 29-31 Januari 2026
- **Lokasi**: SMA Negeri 10 Padang
- **Format Online**: Untuk peserta luar Sumatera Barat
- **Format Offline**: Untuk peserta dalam Sumatera Barat

## 🔧 Modifikasi Data

### Mengubah Harga
File: `js/script.js`
Cari: `competitionData` → ubah nilai `cost`

```javascript
national: { cost: 75000, ... }  // Ubah di sini
```

### Mengubah Kategori
File: `js/script.js`
Cari: `subjects: [` → tambah/hapus kategori

```javascript
subjects: [
  { id: 'astronomi', name: 'Astronomi' },
  { id: 'ai', name: 'Artificial Intelligence' },
  // Tambah kategori baru di sini
]
```

### Mengubah Tanggal
File: `schedule.html`
Cari: "29-31 Januari 2026" → ubah sesuai kebutuhan

### Mengubah Bank
File: `register.html`
Cari: "Bank Mandiri" → ubah nomor & nama bank

## 🎨 Warna Magical Forest

```css
Hijau Zamrud: #0d4b35 (gelap), #3fb983 (terang)
Ungu Mistis: #2d1b4e (gelap), #5a3a7f (accent)
Emas Magis: #d4af37, #ffd700
Teks: #1a1a1a (gelap)
Background: #f5f5f0 (terang)
```

## 📱 Browser Support

✅ Chrome/Edge (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Mobile browsers

## ⚠️ Catatan Penting

1. **Email Konfirmasi**: Peserta akan menerima email dengan nomor peserta
2. **Deadline**: Pendaftaran ditutup 7 hari sebelum tanggal ujian
3. **Tidak Ada Refund**: Biaya tidak dikembalikan setelah ujian penyisihan
4. **Link Ujian Online**: Dikirim 2 hari sebelum ujian

## 🆘 Troubleshooting

**Q: Form tidak berfungsi saat dibuka langsung dari file?**
A: Gunakan HTTP server (Python atau Node.js) untuk menjalankan form

**Q: Harga tidak berubah saat saya pilih kategori?**
A: Pastikan `testLevel` dropdown sudah dipilih terlebih dahulu

**Q: Validasi email tidak berfungsi?**
A: Pastikan format email benar (nama@domain.com)

**Q: Tidak bisa melanjutkan ke step berikutnya?**
A: Lihat pesan error - ada field yang belum diisi dengan benar

## 📞 Kontak

- Email: info@tensailicious.id
- Telepon: +62-XXX-XXX-XXXX

## 📚 Dokumentasi Lengkap

Buka `PANDUAN_FORM.html` di browser untuk dokumentasi interaktif yang lebih lengkap.

---

**Selamat bergabung dengan TENSAILICIOUS 2026! 🌲✨**
