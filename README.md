# Sistem Nirkabel — Media Pembelajaran Interaktif

Website media pembelajaran interaktif berbasis web statis (**HTML5, CSS3, dan Vanilla JavaScript**) untuk mata kuliah **E-Learning** jurusan Teknik Informatika.

## Identitas Pengembang
- **Nama:** Chevan Briyan Breemer
- **NIM:** A123037
- **Universitas:** Universitas Nahdlatul Ulama
- **Mata Kuliah:** E-Learning
- **Dosen Pengampu:** Ibu Yuliana

## Fitur Utama
1. **Beranda & Galeri Video YouTube:** Peta 8 bab pembelajaran, progres belajar tersimpan di `localStorage`, serta video pembelajaran YouTube pilihan dengan filter bahasa.
2. **Tujuan Pembelajaran:** Capaian pembelajaran dan petunjuk penggunaan website.
3. **Materi Lengkap (Bab 1–8):** Pengantar Sistem Nirkabel, Gelombang Elektromagnetik, Komponen Sistem, Modulasi (AM, FM, ASK, FSK, PSK, QAM, OFDM), Propagasi Sinyal, Teknologi Nirkabel (hingga Wi-Fi 7, 5G, LoRa, Satelit), Keamanan (WEP–WPA3), dan Penerapan (IoT, Smart Home, WBAN, V2X, IIoT) — lengkap dengan diagram SVG dan 3 latihan singkat per bab.
4. **Halaman Tugas (Tugas 1–4):** Kartu tugas terstruktur yang terhubung ke konfigurasi link Google Form dan tenggat waktu di `js/config.js`.
5. **3 Simulasi Interaktif:** Visualisasi Gelombang ($\lambda = c/f$), Visualisasi Modulasi (AM, FM, ASK, FSK, PSK), dan Kalkulator Free Space Path Loss (FSPL).
6. **Kuis Evaluasi:** 20 soal pilihan ganda dengan pengacakan soal & opsi jawaban, skor akhir, serta pembahasan lengkap.
7. **Glosarium:** Kamus istilah sistem nirkabel dengan pencarian real-time dan filter kategori.
8. **Tentang & Referensi:** Identitas pengembang serta daftar referensi buku teks, standar resmi (IEEE, 3GPP, Bluetooth SIG, LoRa Alliance), dan video YouTube.

## Cara Mengubah Link Tugas & Video
Cukup edit file `js/config.js`:
- Ganti `formUrl` dan `deadline` pada objek `assignments` (`tugas1` s.d. `tugas4`).
- Tambah atau ubah daftar video YouTube pada array `videos`.

## Cara Deploy ke GitHub Pages
1. Buat repository baru di GitHub (misalnya `sistem-nirkabel`).
2. Upload seluruh isi folder proyek ini ke branch `main`.
3. Buka **Settings → Pages** pada repository GitHub.
4. Pada **Build and deployment**, pilih **Source: Deploy from a branch**, lalu pilih branch **`main`** dan folder **`/ (root)`**, kemudian klik **Save**.
5. Tunggu 1–2 menit hingga tautan `https://username.github.io/sistem-nirkabel/` aktif.
