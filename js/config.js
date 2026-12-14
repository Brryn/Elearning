/* ==========================================================================
   js/config.js
   Konfigurasi terpusat untuk pengumpulan Tugas (Google Form) dan tenggat waktu.
   Anda cukup mengubah URL dan tanggal di file ini tanpa menyentuh file lain.
   ========================================================================== */

window.APP_CONFIG = {
  // Informasi mata kuliah & identitas umum
  courseTitle: "Sistem Nirkabel",
  subjectName: "E-Learning",
  lecturerName: "Ibu Yuliana",

  // Konfigurasi link Google Form / Google Drive & tenggat waktu untuk setiap tugas.
  // Cukup ganti nilai formUrl dengan link asli Anda (otomatis aktif tanpa pengaturan lain).
  assignments: {
    tugas1: {
      deadline: "Senin, 15 Desember 2026 | 23:59 WIB",
      formUrl: "https://drive.google.com/drive/folders/1uI5Xi6CkJ7WBGzXV_eMjpUb8xrVBCCuS?usp=sharing"
    },
    tugas2: {
      deadline: "Senin, 22 Desember 2026 | 23:59 WIB",
      formUrl: "https://drive.google.com/drive/folders/1uI5Xi6CkJ7WBGzXV_eMjpUb8xrVBCCuS?usp=sharing"
    },
    tugas3: {
      deadline: "Senin, 29 Desember 2026 | 23:59 WIB",
      formUrl: "https://drive.google.com/drive/folders/1uI5Xi6CkJ7WBGzXV_eMjpUb8xrVBCCuS?usp=sharing"
    },
    tugas4: {
      deadline: "Senin, 5 Januari 2027 | 23:59 WIB",
      formUrl: "https://drive.google.com/drive/folders/1uI5Xi6CkJ7WBGzXV_eMjpUb8xrVBCCuS?usp=sharing"
    }
  },

  // Daftar video pembelajaran YouTube (dapat diganti atau ditambah kapan saja)
  videos: [
    {
      id: "2YSkp6K9fc4",
      judul: "Jaringan Nirkabel (Wireless)",
      channel: "Ruang Belajar",
      bahasa: "Indonesia",
      bab: [1],
      deskripsi: "Pengenalan dasar konsep jaringan nirkabel, jenis-jenisnya, dan cara kerjanya bagi pemula."
    },
    {
      id: "NCS1zk6vc2A",
      judul: "Jaringan Nirkabel (Wireless Network) — Tutorial Online UT",
      channel: "A3Xtudio",
      bahasa: "Indonesia",
      bab: [1, 3],
      deskripsi: "Pembahasan akademis seputar komponen dan arsitektur jaringan komunikasi nirkabel."
    },
    {
      id: "7onpvQtBkQo",
      judul: "Modulasi Gelombang Elektromagnetik Dari AM ke 5G!",
      channel: "Satriyo Dharmanto",
      bahasa: "Indonesia",
      bab: [2, 4],
      deskripsi: "Penjelasan visual mengenai gelombang elektromagnetik dan teknik modulasi dari AM hingga era 5G."
    },
    {
      id: "_Njd7ZRHU78",
      judul: "Bagaimana Cara Kerja WiFi? Penjelasan Singkat & Mudah Dipahami",
      channel: "tine",
      bahasa: "Indonesia",
      bab: [3, 5, 6],
      deskripsi: "Alur pengiriman data dari router ke perangkat melalui gelombang radio beserta tantangan sinyalnya."
    },
    {
      id: "Qj7ajE9RMhE",
      judul: "How Wi-Fi Works: Radio Waves & Modulation Explained",
      channel: "Getyr_ECE",
      bahasa: "Inggris",
      bab: [4, 5],
      deskripsi: "Animasi teknis bagaimana data biner ditumpangkan pada gelombang radio menggunakan modulasi."
    },
    {
      id: "I-3Ed4qJbd0",
      judul: "How LoRa Works?",
      channel: "MOKOSMART",
      bahasa: "Inggris",
      bab: [6, 8],
      deskripsi: "Cara kerja teknologi LoRa jarak jauh berdaya rendah untuk jaringan sensor IoT."
    },
    {
      id: "fBlIIHUwAds",
      judul: "WEP, WPA, WPA2 — Teknologi Keamanan pada WiFi",
      channel: "Refourma Technology",
      bahasa: "Indonesia",
      bab: [7],
      deskripsi: "Perbandingan protokol enkripsi keamanan jaringan Wi-Fi dan alasan perlunya pengamanan."
    },
    {
      id: "bMQ3W0Vxy3o",
      judul: "WiFi Security! WEP, WPA, WPA2, WPA3 & WPS Explained",
      channel: "Florian Dalwigk",
      bahasa: "Inggris",
      bab: [7, 8],
      deskripsi: "Pembahasan lengkap evolusi keamanan Wi-Fi hingga WPA3 dan proteksi perangkat modern."
    }
  ]
};
