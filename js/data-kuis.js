/* ==========================================================================
   js/data-kuis.js
   20 soal pilihan ganda Sistem Nirkabel mencakup Bab 1–8 lengkap dengan pembahasan.
   Urutan soal dan opsi akan diacak otomatis di js/kuis.js.
   ========================================================================== */

window.DATA_KUIS = [
  {
    id: 1,
    bab: "Bab 1",
    soal: "Ilmuwan yang secara matematis memprediksi keberadaan gelombang elektromagnetik pada tahun 1864 adalah...",
    opsi: ["James Clerk Maxwell", "Guglielmo Marconi", "Nikola Tesla", "Claude Shannon"],
    jawabanBenar: 0,
    pembahasan: "James Clerk Maxwell menyusun persamaan elektromagnetisme pada tahun 1864 yang memprediksi rambatan gelombang elektromagnetik."
  },
  {
    id: 2,
    bab: "Bab 1",
    soal: "Salah satu kelemahan utama jaringan nirkabel dibandingkan jaringan serat optik adalah...",
    opsi: ["Rentan terhadap interferensi dan redaman oleh penghalang fisik", "Tidak bisa dipakai oleh perangkat bergerak", "Membutuhkan kabel tembaga di setiap ruangan", "Tidak mendukung protokol TCP/IP"],
    jawabanBenar: 0,
    pembahasan: "Sinyal radio di ruang terbuka mudah mengalami redaman dinding serta interferensi dari perangkat lain di pita frekuensi yang sama."
  },
  {
    id: 3,
    bab: "Bab 2",
    soal: "Jika suatu pemancar bekerja pada frekuensi 600 MHz, berapakah panjang gelombangnya (c = 3 × 10⁸ m/s)?",
    opsi: ["0,5 meter", "2 meter", "5 meter", "0,05 meter"],
    jawabanBenar: 0,
    pembahasan: "λ = c / f = (3 × 10⁸) / (6 × 10⁸) = 0,5 meter."
  },
  {
    id: 4,
    bab: "Bab 2",
    soal: "Dibandingkan Wi-Fi 5 GHz, keunggulan utama sinyal Wi-Fi 2,4 GHz di dalam rumah bertingkat adalah...",
    opsi: ["Daya tembus dindingnya lebih baik dan jangkauannya lebih luas", "Memiliki lebar kanal 320 MHz", "Bebas sama sekali dari perangkat Bluetooth", "Panjang gelombangnya lebih pendek daripada 5 GHz"],
    jawabanBenar: 0,
    pembahasan: "Frekuensi lebih rendah (2,4 GHz) memiliki panjang gelombang lebih besar (~12,5 cm) sehingga mengalami redaman dinding lebih kecil dibanding 5 GHz (~6 cm)."
  },
  {
    id: 5,
    bab: "Bab 2",
    soal: "Parameter gelombang yang menggambarkan tinggi simpangan maksimum dan berkaitan dengan kekuatan sinyal adalah...",
    opsi: ["Amplitudo", "Frekuensi", "Periode", "Polarisasi"],
    jawabanBenar: 0,
    pembahasan: "Amplitudo mengukur simpangan puncak gelombang dari titik setimbang yang merepresentasikan kekuatan/energi sinyal."
  },
  {
    id: 6,
    bab: "Bab 3",
    soal: "Pada sisi pemancar (transmitter), komponen yang bertugas menguatkan daya sinyal tepat sebelum dikirim ke antena adalah...",
    opsi: ["Power Amplifier (PA)", "Low-Noise Amplifier (LNA)", "Bandpass Filter penerima", "Analog-to-Digital Converter"],
    jawabanBenar: 0,
    pembahasan: "Power Amplifier (PA) memperkuat sinyal termodulasi agar memiliki daya pancar memadai saat keluar dari antena."
  },
  {
    id: 7,
    bab: "Bab 3",
    soal: "Perbedaan utama antara antena omnidirectional dan antena directional adalah...",
    opsi: ["Omnidirectional memancarkan 360° horizontal, sedangkan directional memfokuskan sinyal ke satu arah dengan gain lebih tinggi", "Omnidirectional hanya untuk satelit, directional untuk Bluetooth", "Directional tidak dapat menerima sinyal", "Omnidirectional selalu menggunakan kabel optik"],
    jawabanBenar: 0,
    pembahasan: "Antena omnidirectional menyebar merata 360° secara horizontal, sedangkan antena directional mengarahkan energi ke satu sektor atau titik tertentu."
  },
  {
    id: 8,
    bab: "Bab 4",
    soal: "Teknik modulasi analog yang mengubah-ubah frekuensi gelombang pembawa sesuai sinyal informasi sementara amplitudonya tetap disebut...",
    opsi: ["FM (Frequency Modulation)", "AM (Amplitude Modulation)", "ASK (Amplitude Shift Keying)", "WEP"],
    jawabanBenar: 0,
    pembahasan: "Pada FM, informasi disisipkan pada variasi frekuensi carrier sehingga lebih tahan terhadap gangguan noise amplitudo."
  },
  {
    id: 9,
    bab: "Bab 4",
    soal: "Pada modulasi digital BPSK (Binary Phase Shift Keying), bit 0 dan 1 dibedakan berdasarkan...",
    opsi: ["Pergeseran fasa gelombang sebesar 180°", "Perubahan warna cahaya", "Perubahan panjang kabel antena", "Penghentian gelombang sepenuhnya untuk bit 0"],
    jawabanBenar: 0,
    pembahasan: "BPSK menggunakan dua kondisi fasa yang berlawanan (0° dan 180°) untuk mewakili 1 bit per simbol."
  },
  {
    id: 10,
    bab: "Bab 4",
    soal: "Teknologi modulasi yang memecah kanal lebar menjadi banyak subcarrier sempit yang saling ortogonal agar tahan multipath adalah...",
    opsi: ["OFDM", "AM", "ASK", "CSMA/CD"],
    jawabanBenar: 0,
    pembahasan: "OFDM (Orthogonal Frequency-Division Multiplexing) membagi pita menjadi banyak subcarrier ortogonal dan dipakai pada Wi-Fi modern, 4G, dan 5G."
  },
  {
    id: 11,
    bab: "Bab 5",
    soal: "Kondisi ketika sinyal radio memantul pada permukaan luas seperti dinding beton atau gedung kaca disebut...",
    opsi: ["Refleksi", "Difraksi", "Hamburan (Scattering)", "Modulasi QAM"],
    jawabanBenar: 0,
    pembahasan: "Refleksi terjadi ketika gelombang mengenai benda atau permukaan yang ukurannya jauh lebih besar dari panjang gelombangnya."
  },
  {
    id: 12,
    bab: "Bab 5",
    soal: "Ketika gelombang radio menumbuk benda-benda kecil atau kasar seperti dedaunan pohon dan butiran hujan sehingga terpecah ke banyak arah, fenomena itu disebut...",
    opsi: ["Hamburan (Scattering)", "Line of Sight", "Roaming", "Handover"],
    jawabanBenar: 0,
    pembahasan: "Scattering (hamburan) terjadi akibat partikel atau permukaan kasar yang berukuran sebanding atau lebih kecil dari panjang gelombang."
  },
  {
    id: 13,
    bab: "Bab 5",
    soal: "Apa dampak negatif dari fenomena multipath pada penerima nirkabel?",
    opsi: ["Sinyal datang dari berbagai jalur dengan fasa berbeda sehingga dapat saling melemahkan (fading)", "Kecepatan cahaya meningkat drastis", "Frekuensi router otomatis berubah ke NFC", "Baterai router terisi ulang otomatis"],
    jawabanBenar: 0,
    pembahasan: "Multipath menyebabkan sinyal langsung dan pantulan tiba di waktu berbeda; bila fasanya berlawanan, terjadi destructive interference (fading)."
  },
  {
    id: 14,
    bab: "Bab 6",
    soal: "Teknologi yang bekerja di pita sub-GHz (seperti 920–923 MHz di Indonesia), hemat daya bertahun-tahun, dan mampu menjangkau beberapa kilometer untuk sensor IoT adalah...",
    opsi: ["LoRa", "NFC", "Bluetooth Classic", "Inframerah"],
    jawabanBenar: 0,
    pembahasan: "LoRa adalah teknologi LPWAN yang dioptimalkan untuk jarak jauh (2–15+ km) dan daya sangat rendah dengan bitrate kecil."
  },
  {
    id: 15,
    bab: "Bab 6",
    soal: "Standar Wi-Fi generasi terbaru yang menggunakan spesifikasi IEEE 802.11be dengan dukungan kanal 320 MHz dan 4096-QAM adalah...",
    opsi: ["Wi-Fi 7", "Wi-Fi 4", "Wi-Fi 5", "Bluetooth 5.3"],
    jawabanBenar: 0,
    pembahasan: "Wi-Fi 7 mengacu pada standar IEEE 802.11be dengan fitur 320 MHz, 4096-QAM, dan Multi-Link Operation (MLO)."
  },
  {
    id: 16,
    bab: "Bab 6",
    soal: "Mengapa satelit orbit rendah (LEO) memiliki latensi jauh lebih kecil daripada satelit GEO?",
    opsi: ["Karena ketinggian orbit LEO (~500–1.200 km) jauh lebih dekat ke bumi dibanding GEO (~35.786 km)", "Karena satelit LEO tidak memakai gelombang elektromagnetik", "Karena satelit GEO hanya bekerja di dalam ruangan", "Karena sinyal LEO merambat lebih cepat dari cahaya"],
    jawabanBenar: 0,
    pembahasan: "Jarak tempuh sinyal bolak-balik ke orbit LEO jauh lebih singkat daripada ke orbit geostasioner (35.786 km), sehingga latensi turun dari ~250+ ms menjadi ~25–50 ms."
  },
  {
    id: 17,
    bab: "Bab 7",
    soal: "Mengapa protokol keamanan WEP tidak lagi boleh digunakan pada jaringan Wi-Fi saat ini?",
    opsi: ["Memakai algoritma RC4 dengan IV 24-bit yang sangat pendek sehingga mudah dibobol dalam hitungan menit", "Tidak mendukung perangkat smartphone", "Membutuhkan kecepatan 100 Gbps", "Hanya bisa berjalan di jaringan 5G"],
    jawabanBenar: 0,
    pembahasan: "Kelemahan desain RC4 dan panjang Initialization Vector (IV) 24-bit pada WEP membuatnya sangat rentan terhadap serangan pemulihan kunci."
  },
  {
    id: 18,
    bab: "Bab 7",
    soal: "Protokol autentikasi modern pada WPA3 yang menggantikan 4-way handshake WPA2 untuk mencegah serangan kamus offline adalah...",
    opsi: ["SAE (Simultaneous Authentication of Equals)", "WEP-IV", "TKIP-RC4", "Open SSID"],
    jawabanBenar: 0,
    pembahasan: "WPA3 menggunakan SAE (Dragonfly handshake) sehingga penyerang tidak bisa menebak kata sandi secara offline dari hasil tangkapan handshake."
  },
  {
    id: 19,
    bab: "Bab 8",
    soal: "Contoh penerapan sistem nirkabel di sektor kesehatan yang menghubungkan sensor pemantau detak jantung di tubuh pasien secara nirkabel adalah...",
    opsi: ["WBAN (Wireless Body Area Network)", "Satelit GEO", "NFC Pembayaran Tol", "Repeater FM"],
    jawabanBenar: 0,
    pembahasan: "WBAN adalah jaringan sensor nirkabel berdaya rendah yang beroperasi di sekitar atau pada tubuh manusia untuk pemantauan medis."
  },
  {
    id: 20,
    bab: "Bab 8",
    soal: "Dalam ekosistem Smart Home, teknologi seperti Zigbee atau Thread sering dipilih untuk lampu dan sensor pintu dibanding Wi-Fi karena...",
    opsi: ["Konsumsi dayanya jauh lebih rendah dan mendukung jaringan mesh antar-perangkat", "Kecepatan unduhnya 46 Gbps", "Mampu menjangkau jarak 50 km tanpa gateway", "Tidak memerlukan alamat jaringan sama sekali"],
    jawabanBenar: 0,
    pembahasan: "Zigbee dan Thread dirancang hemat energi dengan topologi mesh sehingga sensor bertenaga baterai dapat bertahan lama dan saling meneruskan sinyal."
  }
];
