/* ==========================================================================
   js/data-tugas.js
   Data 4 tugas terstruktur. Link Google Form dan tenggat waktu diambil otomatis
   dari window.APP_CONFIG di js/config.js.
   ========================================================================== */

window.DATA_TUGAS = [
  {
    id: "tugas1",
    kode: "Tugas 1",
    cakupanBab: "Bab 1 – 2",
    judul: "Rangkuman Konsep Dasar & Hitungan Gelombang",
    tujuan: "Memahami dasar sistem komunikasi nirkabel serta mampu menghitung hubungan antara frekuensi, panjang gelombang, dan kecepatan cahaya.",
    petunjuk: [
      "Buat rangkuman ringkas (1–2 halaman) mengenai definisi sistem nirkabel, evolusi singkatnya, serta kelebihan dan kekurangannya.",
      "Kerjakan 5 soal hitungan frekuensi (f) dan panjang gelombang (λ) menggunakan rumus λ = c / f (c = 3 × 10⁸ m/s): (a) Wi-Fi 2,4 GHz, (b) Wi-Fi 5 GHz, (c) Radio FM 100 MHz, (d) LoRa 923 MHz, dan (e) cari frekuensi jika panjang gelombang diketahui 0,15 m.",
      "Tuliskan langkah perhitungan secara jelas dan sertakan satuan yang tepat."
    ],
    formatFile: "PDF (.pdf), maksimal 5 MB. Penamaan: Tugas1_NIM_Nama.pdf",
    kriteria: [
      "Kelengkapan dan ketepatan isi rangkuman (40%)",
      "Ketepatan rumus, langkah hitung, dan satuan pada 5 soal (45%)",
      "Kerapian penulisan dan struktur dokumen (15%)"
    ]
  },
  {
    id: "tugas2",
    kode: "Tugas 2",
    cakupanBab: "Bab 3 – 5",
    judul: "Analisis Sinyal Wi-Fi Lemah & Denah Sederhana",
    tujuan: "Menganalisis faktor antena, redaman material, multipath, dan interferensi terhadap kualitas sinyal Wi-Fi di lingkungan nyata.",
    petunjuk: [
      "Pilih satu lokasi nyata (rumah, kos, atau ruang di kampus) yang memiliki area dengan sinyal Wi-Fi lemah (dead zone).",
      "Gambar denah sederhana ruangan tersebut (boleh dibuat digital atau digambar tangan lalu difoto rapi) dan tandai posisi router serta titik-titik uji sinyal.",
      "Analisis minimal 3 penyebab sinyal melemah berdasarkan materi Bab 3–5 (misalnya dinding beton, jarak, interferensi perangkat lain, atau posisi antena).",
      "Berikan rekomendasi perbaikan yang realistis (contoh: memindahkan router, mengatur arah antena, mengganti kanal, atau menambah Access Point)."
    ],
    formatFile: "PDF (.pdf) berisi denah + laporan analisis. Penamaan: Tugas2_NIM_Nama.pdf",
    kriteria: [
      "Kejelasan denah lokasi dan penandaan posisi router (30%)",
      "Ketepatan analisis teknis penyebab redaman/interferensi (45%)",
      "Kualitas solusi perbaikan yang diusulkan (25%)"
    ]
  },
  {
    id: "tugas3",
    kode: "Tugas 3",
    cakupanBab: "Bab 6",
    judul: "Tabel Perbandingan Teknologi Nirkabel & Contoh Penerapan",
    tujuan: "Membandingkan karakteristik teknis Wi-Fi, Bluetooth, NFC, dan LoRa sehingga mampu memilih teknologi yang tepat untuk suatu kasus.",
    petunjuk: [
      "Susun tabel perbandingan untuk 4 teknologi: Wi-Fi, Bluetooth, NFC, dan LoRa.",
      "Kolom wajib di tabel: Pita Frekuensi, Jangkauan Maksimal, Kecepatan Transfer Data, Konsumsi Daya, dan Topologi/Karakteristik Utama.",
      "Di bawah tabel, jelaskan masing-masing 2 contoh penerapan nyata di kehidupan sehari-hari atau industri untuk keempat teknologi tersebut.",
      "Tambahkan satu paragraf kesimpulan: mengapa tidak semua perangkat IoT menggunakan Wi-Fi?"
    ],
    formatFile: "PDF (.pdf), maksimal 5 MB. Penamaan: Tugas3_NIM_Nama.pdf",
    kriteria: [
      "Akurasi angka teknis pada tabel perbandingan (45%)",
      "Relevansi contoh penggunaan nyata tiap teknologi (35%)",
      "Ketajaman analisis kesimpulan pemilihan teknologi (20%)"
    ]
  },
  {
    id: "tugas4",
    kode: "Tugas 4",
    cakupanBab: "Bab 7 – 8",
    judul: "Studi Kasus Keamanan Wi-Fi Publik & Solusinya",
    tujuan: "Mengidentifikasi risiko serangan pada jaringan Wi-Fi publik terbuka serta merancang langkah mitigasi dari sisi pengguna dan pengelola jaringan.",
    petunjuk: [
      "Bayangkan skenario mahasiswa yang mengakses portal akademik atau mobile banking melalui Wi-Fi gratis tanpa kata sandi di sebuah kafe atau area publik.",
      "Identifikasi minimal 3 ancaman keamanan yang mungkin terjadi (misalnya Evil Twin AP, Packet Sniffing, atau Man-in-the-Middle Attack) dan jelaskan cara kerjanya secara ringkas.",
      "Susun langkah pencegahan dari dua sudut pandang: (1) bagi pengguna (HTTPS, VPN, mematikan auto-connect) dan (2) bagi pengelola jaringan (WPA3, isolasi klien, firewall).",
      "Kaitkan juga dampaknya jika skenario serupa terjadi pada perangkat IoT atau Smart Home."
    ],
    formatFile: "PDF (.pdf), 2–3 halaman. Penamaan: Tugas4_NIM_Nama.pdf",
    kriteria: [
      "Ketepatan identifikasi dan penjelasan ancaman keamanan (40%)",
      "Kelengkapan solusi teknis untuk pengguna dan pengelola (40%)",
      "Keterkaitan studi kasus dengan penerapan IoT/Smart Home (20%)"
    ]
  }
];
