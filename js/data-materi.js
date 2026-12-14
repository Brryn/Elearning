/* ==========================================================================
   js/data-materi.js
   Konten lengkap 8 Bab Sistem Nirkabel untuk mahasiswa Teknik Informatika.
   Setiap bab memiliki: penjelasan lengkap, diagram SVG, contoh nyata,
   rangkuman, dan 3 soal latihan singkat interaktif.
   ========================================================================== */

window.DATA_MATERI = [
  {
    id: 1,
    slug: "bab-1",
    judul: "Pengantar Sistem Nirkabel",
    ringkasanSingkat: "Definisi komunikasi nirkabel, sejarah singkat, kelebihan, dan keterbatasannya.",
    estimasi: "10 menit",
    kontenHtml: `
      <p><strong>Sistem nirkabel (wireless system)</strong> adalah metode pengiriman data, suara, atau video dari satu perangkat ke perangkat lain tanpa menggunakan kabel fisik sebagai media penghantar. Sebagai gantinya, informasi ditumpangkan ke dalam <strong>gelombang elektromagnetik</strong> (umumnya gelombang radio atau gelombang mikro) yang merambat melalui udara maupun ruang hampa.</p>

      <h3>Sejarah Singkat Komunikasi Nirkabel</h3>
      <ul>
        <li><strong>1864 – James Clerk Maxwell:</strong> Merumuskan teori matematika elektromagnetisme dan memprediksi keberadaan gelombang elektromagnetik yang merambat dengan kecepatan cahaya.</li>
        <li><strong>1887 – Heinrich Hertz:</strong> Membuktikan eksperimen pertama pemancaran dan penerimaan gelombang radio di laboratorium. Satuan frekuensi <em>Hertz (Hz)</em> diambil dari namanya.</li>
        <li><strong>1895–1901 – Guglielmo Marconi:</strong> Mengembangkan telegrafi nirkabel jarak jauh hingga berhasil mengirim sinyal radio melintasi Samudra Atlantik pada tahun 1901.</li>
        <li><strong>1971 – ALOHAnet:</strong> Universitas Hawaii menciptakan jaringan paket radio nirkabel pertama yang menjadi cikal bakal protokol akses media modern (termasuk Ethernet dan Wi-Fi).</li>
        <li><strong>1997 – Standar IEEE 802.11 (Wi-Fi):</strong> Standar jaringan lokal nirkabel komersial resmi dirilis, lalu berkembang pesat bersamaan dengan jaringan seluler 2G hingga 5G serta Internet of Things (IoT).</li>
      </ul>

      <figure class="diagram-box">
        <svg viewBox="0 0 680 210" width="100%" height="210" role="img" aria-label="Diagram perbandingan komunikasi kabel dan nirkabel">
          <rect x="10" y="10" width="660" height="190" rx="16" fill="#ffffff" stroke="#c4e7e5" stroke-width="2"/>
          <!-- Sisi Kabel -->
          <rect x="30" y="30" width="280" height="150" rx="12" fill="#e7f6f5"/>
          <text x="170" y="56" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" fill="#253c96">Komunikasi Berkabel</text>
          <rect x="55" y="88" width="60" height="44" rx="8" fill="#19244e"/>
          <text x="85" y="114" text-anchor="middle" font-size="12" fill="#ffffff" font-weight="bold">PC A</text>
          <line x1="115" y1="110" x2="225" y2="110" stroke="#253c96" stroke-width="5"/>
          <rect x="225" y="88" width="60" height="44" rx="8" fill="#19244e"/>
          <text x="255" y="114" text-anchor="middle" font-size="12" fill="#ffffff" font-weight="bold">PC B</text>
          <text x="170" y="158" text-anchor="middle" font-size="12" fill="#19244e">Media: Tembaga / Serat Optik</text>

          <!-- Sisi Nirkabel -->
          <rect x="350" y="30" width="300" height="150" rx="12" fill="#fde3b4"/>
          <text x="500" y="56" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" fill="#253c96">Komunikasi Nirkabel</text>
          <rect x="372" y="88" width="64" height="44" rx="8" fill="#253c96"/>
          <text x="404" y="114" text-anchor="middle" font-size="12" fill="#ffffff" font-weight="bold">Router</text>
          <path d="M452 94 Q470 110 452 126" fill="none" stroke="#f36b2e" stroke-width="4" stroke-linecap="round"/>
          <path d="M466 84 Q492 110 466 136" fill="none" stroke="#f36b2e" stroke-width="4" stroke-linecap="round"/>
          <path d="M480 74 Q514 110 480 146" fill="none" stroke="#19244e" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>
          <rect x="556" y="84" width="70" height="50" rx="10" fill="#19244e"/>
          <text x="591" y="114" text-anchor="middle" font-size="12" fill="#ffffff" font-weight="bold">Laptop</text>
          <text x="500" y="158" text-anchor="middle" font-size="12" fill="#19244e">Media: Gelombang Elektromagnetik</text>
        </svg>
        <figcaption>Gambar 1.1 Perbandingan jalur transmisi fisik (kabel) dan transmisi udara (nirkabel).</figcaption>
      </figure>

      <h3>Kelebihan dan Kekurangan Sistem Nirkabel</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Kelebihan</th>
              <th>Kekurangan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Mobilitas tinggi:</strong> Pengguna dapat berpindah tempat sambil tetap terhubung ke jaringan.</td>
              <td><strong>Rentan interferensi:</strong> Sinyal dapat terganggu perangkat lain pada frekuensi yang sama atau berdekatan.</td>
            </tr>
            <tr>
              <td><strong>Instalasi fleksibel & cepat:</strong> Tidak perlu menarik kabel menembus dinding, sungai, atau gedung bertingkat.</td>
              <td><strong>Redaman & hambatan fisik:</strong> Dinding beton, logam, dan hujan melemahkan kekuatan sinyal.</td>
            </tr>
            <tr>
              <td><strong>Skalabilitas mudah:</strong> Menambah perangkat baru cukup dengan autentikasi tanpa menambah port kabel.</td>
              <td><strong>Risiko keamanan lebih tinggi:</strong> Siapa pun di area jangkauan dapat menangkap sinyal udara jika enkripsi lemah.</td>
            </tr>
            <tr>
              <td><strong>Mendukung IoT & sensor lapangan:</strong> Ideal untuk perangkat bergerak atau yang sulit dijangkau listrik/kabel LAN.</td>
              <td><strong>Kapasitas pita berbagi (shared medium):</strong> Banyak pengguna dalam satu sel/AP harus berbagi lebar pita.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout-box">
        <h4>Contoh Nyata di Sekitar Kita</h4>
        <p>Saat mahasiswa berjalan dari gedung kuliah menuju perpustakaan sambil melakukan panggilan video WhatsApp menggunakan Wi-Fi kampus lalu otomatis berpindah ke jaringan 4G/5G, sistem nirkabel menjaga koneksi tetap aktif tanpa seutas kabel pun.</p>
      </div>

      <div class="callout-box callout-mango">
        <h4>Rangkuman Bab 1</h4>
        <p>Sistem nirkabel mengirimkan informasi melalui gelombang elektromagnetik tanpa kabel fisik. Meski unggul dari sisi mobilitas dan kemudahan ekspansi, sistem ini menuntut perhatian khusus pada manajemen interferensi, redaman sinyal, serta enkripsi keamanan.</p>
      </div>
    `,
    latihan: [
      {
        tanya: "Ilmuwan yang pertama kali membuktikan keberadaan gelombang radio secara eksperimental di laboratorium adalah...",
        opsi: ["James Clerk Maxwell", "Heinrich Hertz", "Alan Turing", "Tim Berners-Lee"],
        benar: 1,
        bahas: "Heinrich Hertz membuktikan gelombang radio secara eksperimental pada tahun 1887."
      },
      {
        tanya: "Manakah yang merupakan kelebihan utama sistem nirkabel dibanding jaringan kabel?",
        opsi: ["Bebas dari interferensi elektromagnetik", "Mobilitas pengguna tanpa terikat kabel fisik", "Kecepatan selalu lebih tinggi dari serat optik", "Tidak memerlukan enkripsi keamanan"],
        benar: 1,
        bahas: "Mobilitas dan fleksibilitas instalasi merupakan keunggulan utama jaringan nirkabel."
      },
      {
        tanya: "Mengapa jaringan nirkabel lebih rentan terhadap penyadapan dibanding kabel LAN?",
        opsi: ["Karena sinyal memancar ke ruang terbuka dan bisa ditangkap penerima lain dalam jangkauan", "Karena kabel LAN tidak menggunakan listrik", "Karena nirkabel tidak bisa memakai password", "Karena nirkabel hanya bekerja di malam hari"],
        benar: 0,
        bahas: "Media udara bersifat broadcast/terbuka sehingga pihak ketiga di radius jangkauan dapat mengendus paket jika tidak dienkripsi."
      }
    ]
  },
  {
    id: 2,
    slug: "bab-2",
    judul: "Gelombang Elektromagnetik & Spektrum Frekuensi",
    ringkasanSingkat: "Konsep frekuensi, panjang gelombang, amplitudo, bandwidth, dan pita spektrum radio.",
    estimasi: "12 menit",
    kontenHtml: `
      <p>Untuk memahami bagaimana data melintasi udara, kita harus mengenal sifat dasar <strong>gelombang elektromagnetik</strong>. Gelombang ini terdiri atas medan listrik dan medan magnet yang saling tegak lurus dan merambat pada kecepatan cahaya di ruang hampa (<i>c</i> ≈ 3 × 10<sup>8</sup> m/s).</p>

      <h3>Parameter Utama Gelombang</h3>
      <ul>
        <li><strong>Frekuensi (<i>f</i>):</strong> Jumlah siklus getaran penuh dalam satu detik, diukur dalam <strong>Hertz (Hz)</strong>. Contoh: Wi-Fi 2,4 GHz berarti gelombang bergetar 2,4 miliar kali per detik.</li>
        <li><strong>Panjang Gelombang (<i>λ</i>):</strong> Jarak fisik antara dua puncak gelombang yang berurutan (satuan meter). Dihubungkan dengan rumus:
          <br><strong><i>λ</i> = <i>c</i> / <i>f</i></strong> (di mana <i>c</i> = 3 × 10<sup>8</sup> m/s). Semakin tinggi frekuensi, semakin pendek panjang gelombangnya.</li>
        <li><strong>Amplitudo (<i>A</i>):</strong> Ketinggian simpangan maksimum gelombang dari titik setimbang. Amplitudo berkaitan erat dengan kekuatan atau daya sinyal.</li>
        <li><strong>Bandwidth (Lebar Pita):</strong> Selisih antara frekuensi tertinggi dan terendah pada suatu kanal (<i>B</i> = <i>f</i><sub>maks</sub> − <i>f</i><sub>min</sub>). Semakin lebar bandwidth, semakin besar potensi laju data (throughput) yang dapat dikirim.</li>
      </ul>

      <figure class="diagram-box">
        <svg viewBox="0 0 680 220" width="100%" height="220" role="img" aria-label="Diagram amplitudo dan panjang gelombang">
          <rect x="10" y="10" width="660" height="200" rx="16" fill="#19244e"/>
          <!-- Garis sumbu -->
          <line x1="40" y1="115" x2="640" y2="115" stroke="#c4e7e5" stroke-width="1.5" stroke-dasharray="5 5"/>
          <!-- Gelombang Sinus -->
          <path d="M50 115 Q100 35, 150 115 T250 115 T350 115 T450 115 T550 115 T630 115" fill="none" stroke="#f59a1e" stroke-width="4"/>
          <!-- Penanda Amplitudo -->
          <line x1="100" y1="115" x2="100" y2="75" stroke="#f36b2e" stroke-width="3"/>
          <circle cx="100" cy="75" r="4.5" fill="#f36b2e"/>
          <text x="110" y="96" font-size="13" fill="#ffffff" font-weight="bold">Amplitudo (A)</text>
          <!-- Penanda Panjang Gelombang -->
          <line x1="300" y1="55" x2="500" y2="55" stroke="#c4e7e5" stroke-width="2.5"/>
          <line x1="300" y1="50" x2="300" y2="75" stroke="#c4e7e5" stroke-width="2"/>
          <line x1="500" y1="50" x2="500" y2="75" stroke="#c4e7e5" stroke-width="2"/>
          <text x="400" y="42" text-anchor="middle" font-size="13" fill="#c4e7e5" font-weight="bold">Panjang Gelombang (λ)</text>
          <text x="340" y="192" text-anchor="middle" font-size="12" fill="#c4e7e5">Rumus Dasar: λ = c / f  |  c ≈ 3 × 10⁸ m/s</text>
        </svg>
        <figcaption>Gambar 2.1 Hubungan visual amplitudo (tinggi gelombang) dan panjang gelombang (λ).</figcaption>
      </figure>

      <h3>Spektrum Frekuensi Radio</h3>
      <p>Spektrum frekuensi radio dibagi menjadi beberapa pita resmi (menurut standar ITU):</p>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Pita Frekuensi</th>
              <th>Rentang</th>
              <th>Karakteristik & Contoh Penggunaan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>HF (High Frequency)</strong></td>
              <td>3 – 30 MHz</td>
              <td>Dipantulkan ionosfer, komunikasi radio jarak jauh lintas benua / amatir.</td>
            </tr>
            <tr>
              <td><strong>VHF (Very High Frequency)</strong></td>
              <td>30 – 300 MHz</td>
              <td>Siaran radio FM (88–108 MHz), komunikasi penerbangan, televisi VHF.</td>
            </tr>
            <tr>
              <td><strong>UHF (Ultra High Frequency)</strong></td>
              <td>300 MHz – 3 GHz</td>
              <td>TV digital, GPS, LoRa (923 MHz), Seluler 4G/5G sub-3 GHz, Wi-Fi 2,4 GHz, Bluetooth.</td>
            </tr>
            <tr>
              <td><strong>SHF (Super High Frequency)</strong></td>
              <td>3 – 30 GHz</td>
              <td>Wi-Fi 5 GHz & 6 GHz, Radar, komunikasi satelit, backhaul gelombang mikro.</td>
            </tr>
            <tr>
              <td><strong>EHF (Extremely High Frequency)</strong></td>
              <td>30 – 300 GHz</td>
              <td>Gelombang milimeter (mmWave) pada 5G berkecepatan sangat tinggi, jangkauan pendek.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout-box">
        <h4>Contoh Perhitungan Nyata</h4>
        <p>Berapa panjang gelombang Wi-Fi pada frekuensi <strong>2,4 GHz</strong> (2,4 × 10<sup>9</sup> Hz)?<br>
        <i>λ</i> = (3 × 10<sup>8</sup>) / (2,4 × 10<sup>9</sup>) = <strong>0,125 meter = 12,5 cm</strong>.<br>
        Bandingkan dengan Wi-Fi <strong>5 GHz</strong>: <i>λ</i> = 0,06 m = <strong>6 cm</strong>. Karena panjang gelombangnya lebih pendek, sinyal 5 GHz lebih cepat teredam oleh dinding daripada 2,4 GHz, tetapi memiliki kanal yang lebih banyak dan bandwidth lebih lebar.</p>
      </div>

      <div class="callout-box callout-mango">
        <h4>Rangkuman Bab 2</h4>
        <p>Frekuensi berbanding terbalik dengan panjang gelombang (<i>λ</i> = <i>c</i> / <i>f</i>). Frekuensi rendah menembus halangan lebih baik dan menjangkau lebih jauh, sedangkan frekuensi tinggi menyediakan bandwidth lebih lebar untuk kecepatan data tinggi.</p>
      </div>
    `,
    latihan: [
      {
        tanya: "Jika frekuensi suatu sinyal dinaikkan menjadi dua kali lipat, apa yang terjadi pada panjang gelombangnya (λ)?",
        opsi: ["Menjadi dua kali lebih panjang", "Menjadi setengahnya (lebih pendek)", "Tetap sama", "Menjadi nol"],
        benar: 1,
        bahas: "Karena λ = c / f, frekuensi berbanding terbalik dengan panjang gelombang."
      },
      {
        tanya: "Hitung panjang gelombang sinyal radio pada frekuensi 300 MHz (c = 3 × 10⁸ m/s):",
        opsi: ["0,1 meter", "1 meter", "10 meter", "100 meter"],
        benar: 1,
        bahas: "300 MHz = 3 × 10⁸ Hz, maka λ = (3 × 10⁸) / (3 × 10⁸) = 1 meter."
      },
      {
        tanya: "Ukuran lebar rentang frekuensi yang tersedia dalam suatu saluran komunikasi disebut...",
        opsi: ["Amplitudo", "Fasa", "Bandwidth", "Atenuasi"],
        benar: 2,
        bahas: "Bandwidth adalah selisih antara frekuensi tertinggi dan terendah pada kanal transmisi."
      }
    ]
  },
  {
    id: 3,
    slug: "bab-3",
    judul: "Komponen Sistem Nirkabel",
    ringkasanSingkat: "Pemancar, penerima, antena omnidirectional vs directional, serta media transmisi.",
    estimasi: "10 menit",
    kontenHtml: `
      <p>Setiap komunikasi nirkabel membutuhkan perangkat keras yang mengubah data digital menjadi sinyal elektromagnetik, memancarkannya ke udara, lalu menangkap dan menerjemahkannya kembali di sisi tujuan.</p>

      <h3>1. Pemancar (Transmitter)</h3>
      <p>Pemancar bertugas menyiapkan sinyal agar siap dipancarkan. Komponen utamanya meliputi:</p>
      <ul>
        <li><strong>Encoder / Baseband Processor:</strong> Mengemas data biner (bit 0 dan 1) serta menambahkan bit koreksi kesalahan.</li>
        <li><strong>Modulator & Oscillator:</strong> Menghasilkan gelombang pembawa (<em>carrier wave</em>) berfrekuensi tinggi lalu memodulasikannya dengan data.</li>
        <li><strong>Power Amplifier (PA):</strong> Menguatkan daya sinyal sebelum dikirim ke antena.</li>
      </ul>

      <h3>2. Penerima (Receiver)</h3>
      <p>Penerima bekerja menangkap sinyal sangat lemah dari udara dan memulihkan data aslinya:</p>
      <ul>
        <li><strong>Low-Noise Amplifier (LNA):</strong> Menguatkan sinyal lemah dari antena dengan tambahan derau (<em>noise</em>) seminimal mungkin.</li>
        <li><strong>Bandpass Filter:</strong> Menyaring hanya frekuensi yang diinginkan dan membuang sinyal pengganggu di luar kanal.</li>
        <li><strong>Demodulator & Decoder:</strong> Memisahkan informasi dari gelombang pembawa dan mengubahnya kembali menjadi bit data.</li>
      </ul>

      <h3>3. Antena: Omnidirectional vs Directional</h3>
      <p>Antena berperan sebagai transduser yang mengubah arus listrik bolak-balik menjadi gelombang elektromagnetik (dan sebaliknya).</p>
      <ul>
        <li><strong>Antena Omnidirectional:</strong> Memancarkan sinyal ke segala arah pada bidang horizontal (360°), mirip pola donat. Cocok untuk router Wi-Fi di tengah ruangan atau menara seluler cakupan lokal.</li>
        <li><strong>Antena Directional (Terarah):</strong> Memfokuskan energi sinyal ke satu arah tertentu sehingga memiliki <em>gain</em> lebih tinggi dan jarak jangkau jauh. Contohnya antena parabola, antena Yagi, atau antena sektoral untuk tautan antar-gedung (<em>Point-to-Point</em>).</li>
      </ul>

      <figure class="diagram-box">
        <svg viewBox="0 0 680 220" width="100%" height="220" role="img" aria-label="Diagram alur pemancar, antena, media transmisi, dan penerima">
          <rect x="10" y="10" width="660" height="200" rx="16" fill="#ffffff" stroke="#c4e7e5" stroke-width="2"/>
          <!-- TX -->
          <rect x="30" y="65" width="120" height="72" rx="12" fill="#253c96"/>
          <text x="90" y="96" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" fill="#ffffff">Pemancar</text>
          <text x="90" y="116" text-anchor="middle" font-size="11" fill="#c4e7e5">Encoder + PA</text>
          <!-- Antena TX -->
          <line x1="150" y1="101" x2="215" y2="101" stroke="#19244e" stroke-width="3"/>
          <line x1="215" y1="101" x2="215" y2="55" stroke="#19244e" stroke-width="4"/>
          <circle cx="215" cy="52" r="6" fill="#f36b2e"/>
          <text x="215" y="138" text-anchor="middle" font-size="11" fill="#19244e" font-weight="bold">Antena TX</text>

          <!-- Media Transmisi -->
          <path d="M250 72 Q272 95 250 118" fill="none" stroke="#f59a1e" stroke-width="3.5"/>
          <path d="M268 62 Q296 95 268 128" fill="none" stroke="#f36b2e" stroke-width="3.5"/>
          <rect x="295" y="75" width="105" height="44" rx="22" fill="#c4e7e5"/>
          <text x="347" y="101" text-anchor="middle" font-size="12" fill="#19244e" font-weight="bold">Ruang Bebas</text>
          <path d="M425 62 Q400 95 425 128" fill="none" stroke="#f36b2e" stroke-width="3.5"/>

          <!-- Antena RX -->
          <line x1="465" y1="101" x2="465" y2="55" stroke="#19244e" stroke-width="4"/>
          <circle cx="465" cy="52" r="6" fill="#253c96"/>
          <line x1="465" y1="101" x2="530" y2="101" stroke="#19244e" stroke-width="3"/>
          <text x="465" y="138" text-anchor="middle" font-size="11" fill="#19244e" font-weight="bold">Antena RX</text>

          <!-- RX -->
          <rect x="530" y="65" width="120" height="72" rx="12" fill="#19244e"/>
          <text x="590" y="96" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" fill="#ffffff">Penerima</text>
          <text x="590" y="116" text-anchor="middle" font-size="11" fill="#f59a1e">LNA + Demod</text>
        </svg>
        <figcaption>Gambar 3.1 Rantai komponen utama sistem komunikasi nirkabel dari pemancar hingga penerima.</figcaption>
      </figure>

      <h3>4. Media Transmisi Nirkabel</h3>
      <p>Berbeda dengan kabel tembaga atau serat optik, media transmisi nirkabel adalah <strong>atmosfer bumi / ruang bebas</strong> yang dilalui gelombang radio, gelombang mikro, maupun cahaya inframerah (misalnya remote TV). Karena bersifat terbuka, kualitas media transmisi sangat dipengaruhi cuaca, gedung, dan kepadatan pengguna.</p>

      <div class="callout-box">
        <h4>Contoh Nyata</h4>
        <p>Router Wi-Fi di rumah menggunakan <strong>antena omnidirectional</strong> agar laptop di ruang tamu dan ponsel di kamar tidur sama-sama mendapat sinyal. Sebaliknya, kampus yang menghubungkan dua gedung berjarak 1 km tanpa kabel tanam menggunakan dua <strong>antena directional</strong> jenis dish/parabola yang diarahkan saling berhadapan.</p>
      </div>

      <div class="callout-box callout-mango">
        <h4>Rangkuman Bab 3</h4>
        <p>Sistem nirkabel tersusun atas pemancar, antena pemancar, media ruang bebas, antena penerima, dan penerima. Pemilihan antara antena omnidirectional (cakupan luas segala arah) dan directional (jarak jauh satu arah) menentukan efisiensi jaringan.</p>
      </div>
    `,
    latihan: [
      {
        tanya: "Komponen pada penerima yang berfungsi menguatkan sinyal sangat lemah dari antena tanpa menambah banyak derau adalah...",
        opsi: ["Power Amplifier (PA)", "Low-Noise Amplifier (LNA)", "Oscillator", "Modulator"],
        benar: 1,
        bahas: "LNA (Low-Noise Amplifier) berada di bagian awal penerima untuk menguatkan sinyal lemah secara bersih."
      },
      {
        tanya: "Jenis antena yang paling cocok dipasang pada router Wi-Fi di tengah ruang kelas adalah...",
        opsi: ["Antena Parabola", "Antena Omnidirectional", "Antena Yagi jarak jauh", "Antena Satelit GEO"],
        benar: 1,
        bahas: "Antena omnidirectional memancarkan sinyal 360 derajat ke seluruh penjuru ruangan."
      },
      {
        tanya: "Untuk menghubungkan jaringan antar dua gedung kampus berjarak 800 meter secara Point-to-Point, antena yang tepat adalah...",
        opsi: ["Antena Directional", "Antena Omnidirectional daya kecil", "Antena NFC", "Kabel koaksial tanpa penguat"],
        benar: 0,
        bahas: "Antena directional memfokuskan energi ke satu arah tertentu sehingga ideal untuk tautan Point-to-Point jarak jauh."
      }
    ]
  },
  {
    id: 4,
    slug: "bab-4",
    judul: "Modulasi Sinyal",
    ringkasanSingkat: "Memahami AM, FM, ASK, FSK, PSK, QAM, dan OFDM untuk menumpangkan data pada gelombang pembawa.",
    estimasi: "14 menit",
    kontenHtml: `
      <p><strong>Modulasi</strong> adalah proses menumpangkan sinyal informasi (suara analog atau bit digital 0 dan 1) ke dalam gelombang pembawa (<em>carrier wave</em>) berfrekuensi tinggi. Mengapa perlu modulasi? Karena sinyal informasi berfrekuensi rendah tidak dapat merambat jauh lewat udara dan membutuhkan ukuran antena raksasa jika dipancarkan langsung.</p>

      <h3>A. Modulasi Analog</h3>
      <ul>
        <li><strong>AM (Amplitude Modulation):</strong> Amplitudo gelombang pembawa diubah mengikuti sinyal informasi, sementara frekuensinya tetap. Sederhana, tetapi mudah terganggu noise (contoh: radio AM).</li>
        <li><strong>FM (Frequency Modulation):</strong> Frekuensi gelombang pembawa diubah sesuai besarnya sinyal informasi, sedangkan amplitudonya tetap. Jauh lebih tahan terhadap gangguan noise amplitudo (contoh: siaran radio FM).</li>
      </ul>

      <h3>B. Modulasi Digital Dasar</h3>
      <ul>
        <li><strong>ASK (Amplitude Shift Keying):</strong> Bit <code>1</code> dan <code>0</code> direpresentasikan dengan perbedaan amplitudo (misalnya amplitudo tinggi untuk <code>1</code>, rendah/nol untuk <code>0</code>).</li>
        <li><strong>FSK (Frequency Shift Keying):</strong> Bit <code>1</code> menggunakan frekuensi lebih tinggi, sedangkan bit <code>0</code> menggunakan frekuensi lebih rendah (dipakai pada radio paket lama dan Bluetooth dasar GFSK).</li>
        <li><strong>PSK (Phase Shift Keying):</strong> Informasi dikodekan melalui pergeseran <strong>fasa</strong> gelombang. Pada <strong>BPSK</strong> ada 2 fasa (0° dan 180°, 1 bit/simbol). Pada <strong>QPSK</strong> ada 4 fasa (2 bit/simbol).</li>
      </ul>

      <h3>C. Modulasi Modern Kecepatan Tinggi</h3>
      <ul>
        <li><strong>QAM (Quadrature Amplitude Modulation):</strong> Menggabungkan perubahan <strong>amplitudo dan fasa</strong> secara bersamaan. Semakin tinggi tingkat QAM (misalnya 16-QAM, 64-QAM, 256-QAM, 1024-QAM, hingga 4096-QAM pada Wi-Fi 7), semakin banyak bit yang dikirim per simbol, tetapi butuh kualitas sinyal (SNR) yang sangat bersih.</li>
        <li><strong>OFDM (Orthogonal Frequency-Division Multiplexing):</strong> Memecah satu kanal lebar menjadi ratusan hingga ribuan sub-pembawa (<em>subcarrier</em>) sempit yang saling ortogonal (tidak saling mengganggu). OFDM sangat tangguh menghadapi <em>multipath fading</em> dan menjadi tulang punggung Wi-Fi (802.11a/g/n/ac/ax/be) serta 4G LTE/5G.</li>
      </ul>

      <figure class="diagram-box">
        <svg viewBox="0 0 680 230" width="100%" height="230" role="img" aria-label="Perbandingan bentuk gelombang ASK, FSK, dan PSK">
          <rect x="10" y="10" width="660" height="210" rx="16" fill="#19244e"/>
          <text x="55" y="42" font-size="13" fill="#f59a1e" font-weight="bold">Data Bit:</text>
          <text x="200" y="42" text-anchor="middle" font-size="14" fill="#ffffff" font-weight="bold">1</text>
          <text x="360" y="42" text-anchor="middle" font-size="14" fill="#ffffff" font-weight="bold">0</text>
          <text x="520" y="42" text-anchor="middle" font-size="14" fill="#ffffff" font-weight="bold">1</text>
          <line x1="280" y1="25" x2="280" y2="205" stroke="#c4e7e5" stroke-opacity="0.25" stroke-dasharray="4 4"/>
          <line x1="440" y1="25" x2="440" y2="205" stroke="#c4e7e5" stroke-opacity="0.25" stroke-dasharray="4 4"/>

          <!-- ASK -->
          <text x="45" y="88" font-size="13" fill="#c4e7e5" font-weight="bold">ASK</text>
          <path d="M130 85 Q150 55 170 85 T210 85 T250 85 L280 85 L440 85 Q460 55 480 85 T520 85 T560 85 T600 85" fill="none" stroke="#f36b2e" stroke-width="3"/>

          <!-- FSK -->
          <text x="45" y="138" font-size="13" fill="#c4e7e5" font-weight="bold">FSK</text>
          <path d="M130 135 Q142 108 155 135 T180 135 T205 135 T230 135 T255 135 T280 135 Q320 108 360 135 T440 135 Q452 108 465 135 T490 135 T515 135 T540 135 T565 135 T590 135" fill="none" stroke="#f59a1e" stroke-width="3"/>

          <!-- PSK -->
          <text x="45" y="188" font-size="13" fill="#c4e7e5" font-weight="bold">PSK</text>
          <path d="M130 185 Q155 155 180 185 T230 185 T280 185 Q305 215 330 185 T380 185 T430 185 L440 185 Q465 155 490 185 T540 185 T590 185" fill="none" stroke="#c4e7e5" stroke-width="3"/>
        </svg>
        <figcaption>Gambar 4.1 Ilustrasi ASK (perubahan amplitudo), FSK (perubahan frekuensi), dan PSK (perubahan fasa).</figcaption>
      </figure>

      <div class="callout-box">
        <h4>Contoh Nyata</h4>
        <p>Saat Anda berada dekat dengan router Wi-Fi 6, perangkat bernegosiasi memakai <strong>1024-QAM dengan OFDM</strong> agar kecepatan unduh sangat tinggi. Namun ketika Anda berjalan menjauh dan sinyal melemah, router otomatis menurunkan modulasi ke <strong>64-QAM, QPSK, atau BPSK</strong> supaya koneksi tetap stabil tanpa banyak paket rusak.</p>
      </div>

      <div class="callout-box callout-mango">
        <h4>Rangkuman Bab 4</h4>
        <p>Modulasi memetakan sinyal informasi ke parameter amplitudo (AM/ASK), frekuensi (FM/FSK), fasa (PSK), atau gabungan amplitudo-fasa (QAM). Sistem modern memadukan QAM dengan OFDM untuk memaksimalkan kecepatan dan ketahanan sinyal.</p>
      </div>
    `,
    latihan: [
      {
        tanya: "Teknik modulasi digital yang membedakan bit 0 dan 1 dengan menggeser fasa gelombang pembawa adalah...",
        opsi: ["ASK", "FSK", "PSK", "AM"],
        benar: 2,
        bahas: "PSK (Phase Shift Keying) memetakan data digital ke perubahan fasa gelombang."
      },
      {
        tanya: "Modulasi QAM menggabungkan dua parameter gelombang sekaligus, yaitu...",
        opsi: ["Amplitudo dan Fasa", "Frekuensi dan Panjang Gelombang", "Daya dan Kecepatan Cahaya", "Antena dan Filter"],
        benar: 0,
        bahas: "QAM (Quadrature Amplitude Modulation) memvariasikan amplitudo dan fasa secara bersamaan."
      },
      {
        tanya: "Mengapa teknologi Wi-Fi dan 4G/5G mengandalkan teknik OFDM?",
        opsi: ["Karena hanya menggunakan satu kabel tembaga", "Karena membagi kanal menjadi banyak subcarrier ortogonal yang tahan terhadap multipath", "Karena meniadakan kebutuhan antena", "Karena bekerja di bawah 10 Hz"],
        benar: 1,
        bahas: "OFDM membagi kanal lebar menjadi banyak subcarrier sempit yang tahan gangguan multipath."
      }
    ]
  },
  {
    id: 5,
    slug: "bab-5",
    judul: "Propagasi Sinyal",
    ringkasanSingkat: "Line of Sight, refleksi, difraksi, hamburan, multipath, redaman, dan interferensi.",
    estimasi: "12 menit",
    kontenHtml: `
      <p><strong>Propagasi sinyal</strong> menjelaskan bagaimana gelombang radio merambat dari pemancar ke penerima melalui lingkungan nyata yang penuh gedung, pohon, dinding, dan perangkat elektronik lain.</p>

      <h3>Mekanisme Utama Propagasi</h3>
      <ul>
        <li><strong>Line of Sight (LOS):</strong> Sinyal merambat lurus dari antena pemancar ke antena penerima tanpa terhalang benda padat. Kondisi ini menghasilkan kualitas sinyal paling kuat.</li>
        <li><strong>Refleksi (Pantulan):</strong> Terjadi ketika gelombang mengenai permukaan luas dan rata dibanding panjang gelombangnya, seperti dinding beton, kaca gedung, lantai, atau permukaan air.</li>
        <li><strong>Difraksi (Pelenturan):</strong> Gelombang membengkok saat melewati tepi tajam penghalang (misalnya sudut bangunan atau puncak bukit), sehingga sinyal masih bisa diterima di balik bayangan penghalang.</li>
        <li><strong>Hamburan (Scattering):</strong> Gelombang terpecah ke berbagai arah ketika menumbuk objek berukuran kecil atau permukaan kasar seperti dedaunan pohon, tiang lampu, dan butiran hujan.</li>
      </ul>

      <figure class="diagram-box">
        <svg viewBox="0 0 680 230" width="100%" height="230" role="img" aria-label="Diagram propagasi LOS, refleksi, dan difraksi">
          <rect x="10" y="10" width="660" height="210" rx="16" fill="#e7f6f5" stroke="#c4e7e5" stroke-width="2"/>
          <!-- Menara Pemancar -->
          <rect x="65" y="110" width="16" height="80" fill="#19244e"/>
          <circle cx="73" cy="105" r="8" fill="#f36b2e"/>
          <text x="73" y="205" text-anchor="middle" font-size="12" fill="#19244e" font-weight="bold">Pemancar</text>

          <!-- Bangunan / Penghalang -->
          <rect x="290" y="115" width="75" height="75" fill="#253c96"/>
          <text x="327" y="158" text-anchor="middle" font-size="12" fill="#ffffff" font-weight="bold">Gedung</text>

          <!-- Awan / Langit Refleksi -->
          <rect x="275" y="30" width="110" height="24" rx="8" fill="#ffffff" stroke="#253c96"/>
          <text x="330" y="46" text-anchor="middle" font-size="11" fill="#253c96" font-weight="bold">Dinding / Kaca</text>

          <!-- Penerima -->
          <rect x="570" y="135" width="44" height="55" rx="8" fill="#19244e"/>
          <text x="592" y="167" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="bold">RX</text>

          <!-- Jalur LOS (terhalang sebagian/langsung atas) -->
          <line x1="81" y1="105" x2="570" y2="145" stroke="#f36b2e" stroke-width="2.5" stroke-dasharray="6 4"/>
          <text x="200" y="110" font-size="11" fill="#f36b2e" font-weight="bold">LOS</text>

          <!-- Jalur Refleksi -->
          <polyline points="81,102 330,54 570,140" fill="none" stroke="#f59a1e" stroke-width="3"/>
          <text x="455" y="78" font-size="11" fill="#19244e" font-weight="bold">Refleksi</text>

          <!-- Jalur Difraksi -->
          <polyline points="81,105 290,115 365,115 570,155" fill="none" stroke="#253c96" stroke-width="3"/>
          <text x="460" y="128" font-size="11" fill="#253c96" font-weight="bold">Difraksi</text>
        </svg>
        <figcaption>Gambar 5.1 Jalur perambatan sinyal melalui Line of Sight (LOS), Refleksi, dan Difraksi.</figcaption>
      </figure>

      <h3>Gangguan Utama dalam Propagasi</h3>
      <ul>
        <li><strong>Multipath:</strong> Akibat refleksi dan difraksi, sinyal yang sama tiba di penerima melalui banyak jalur dengan waktu tiba dan fasa berbeda. Jika fasa saling berlawanan, terjadi pelemahan sinyal mendadak (<em>destructive interference / fading</em>).</li>
        <li><strong>Redaman (Attenuation):</strong> Berkurangnya kekuatan daya sinyal seiring bertambahnya jarak (<em>Free Space Path Loss</em>) dan penyerapan energi oleh material seperti beton bertulang, kaca film logam, atau air.</li>
        <li><strong>Interferensi:</strong> Tabrakan sinyal dengan gelombang lain di frekuensi yang sama (<em>co-channel interference</em>, misalnya dua router tetangga sama-sama memakai Channel 6) atau frekuensi bersebelahan (<em>adjacent-channel</em>).</li>
      </ul>

      <div class="callout-box">
        <h4>Contoh Nyata</h4>
        <p>Mengapa Wi-Fi di kamar mandi atau di balik lemari logam sering putus-putus? Air pada pipa/dinding keramik serta logam menyerap dan memantulkan gelombang 2,4 GHz dan 5 GHz (redaman tinggi), sementara banyak pantulan di lorong sempit memicu efek <em>multipath</em>.</p>
      </div>

      <div class="callout-box callout-mango">
        <h4>Rangkuman Bab 5</h4>
        <p>Di lingkungan nyata, gelombang tidak hanya bergerak lurus (LOS), tetapi juga memantul (refleksi), membelok (difraksi), dan menyebar (hamburan). Efek tersebut memicu multipath, redaman jarak/material, dan interferensi antar-perangkat.</p>
      </div>
    `,
    latihan: [
      {
        tanya: "Fenomena pembelokan gelombang radio saat melewati tepi tajam sudut gedung disebut...",
        opsi: ["Refleksi", "Difraksi", "Modulasi", "Enkripsi"],
        benar: 1,
        bahas: "Difraksi adalah pelenturan/pembelokan gelombang di sekitar tepi penghalang."
      },
      {
        tanya: "Sinyal yang sama tiba di antena penerima melalui beberapa jalur pantulan dengan waktu berbeda disebut...",
        opsi: ["Line of Sight", "Multipath", "Full Duplex", "Bandwidth"],
        benar: 1,
        bahas: "Multipath terjadi saat penerima menangkap sinyal langsung maupun pantulannya secara bersamaan."
      },
      {
        tanya: "Dua router Wi-Fi yang berdekatan dan sama-sama menggunakan Channel 6 pada pita 2,4 GHz akan mengalami...",
        opsi: ["Co-channel interference", "Difraksi ruang hampa", "Kecepatan ganda otomatis", "Zero path loss"],
        benar: 0,
        bahas: "Penggunaan kanal yang persis sama di area tumpang tindih memicu co-channel interference."
      }
    ]
  },
  {
    id: 6,
    slug: "bab-6",
    judul: "Teknologi Nirkabel Modern",
    ringkasanSingkat: "Wi-Fi (hingga Wi-Fi 7), Bluetooth, NFC, RFID, Zigbee, LoRa, Seluler 1G–5G, dan Satelit.",
    estimasi: "16 menit",
    kontenHtml: `
      <p>Tidak ada satu teknologi nirkabel yang sempurna untuk semua kebutuhan. Jaringan berkecepatan gigabit umumnya berjarak pendek dan boros daya, sedangkan jaringan hemat daya berjarak berkilo-kilometer memiliki kecepatan transfer kecil.</p>

      <h3>1. Wi-Fi (IEEE 802.11 hingga Wi-Fi 7)</h3>
      <p>Wi-Fi adalah teknologi WLAN paling populer. Evolusinya meliputi Wi-Fi 4 (802.11n), Wi-Fi 5 (802.11ac), Wi-Fi 6/6E (802.11ax dengan pita 6 GHz & OFDMA), hingga <strong>Wi-Fi 7 (IEEE 802.11be)</strong> yang mendukung lebar kanal hingga 320 MHz, modulasi 4096-QAM, dan <em>Multi-Link Operation (MLO)</em> dengan kecepatan teoretis hingga ~46 Gbps.</p>

      <h3>2. Jarak Pendek & Hemat Daya: Bluetooth, NFC, RFID, Zigbee</h3>
      <ul>
        <li><strong>Bluetooth (Classic & BLE):</strong> Bekerja di 2,4 GHz. Bluetooth Low Energy (BLE) sangat hemat baterai untuk jam tangan pintar, headset TWS, dan pelacak barang.</li>
        <li><strong>NFC (Near Field Communication):</strong> Bekerja pada 13,56 MHz dengan jarak sangat dekat (&lt; 4–10 cm). Keamanannya terbantu oleh jarak sentuh, cocok untuk e-money, QRIS Tap, dan kartu akses gedung.</li>
        <li><strong>RFID (Radio Frequency Identification):</strong> Menggunakan gelombang radio (LF 125 kHz, HF 13,56 MHz, UHF 860–960 MHz) untuk membaca tag pasif/aktif pada logistik gudang, perpustakaan, dan gerbang tol.</li>
        <li><strong>Zigbee (IEEE 802.15.4):</strong> Jaringan <em>mesh</em> berdaya sangat rendah (umumnya 2,4 GHz), ideal menghubungkan puluhan sensor atau lampu pintar di satu rumah.</li>
      </ul>

      <h3>3. Jarak Jauh: LoRa, Seluler 1G–5G, dan Satelit</h3>
      <ul>
        <li><strong>LoRa / LoRaWAN:</strong> Teknologi LPWAN (<em>Low-Power Wide-Area Network</em>) di pita sub-GHz (seperti 920–923 MHz di Indonesia). Mampu menjangkau 2–15 km dengan baterai bertahan bertahun-tahun, meski kecepatannya rendah (0,3–50 kbps).</li>
        <li><strong>Seluler 1G hingga 5G:</strong>
          <strong>1G</strong> (suara analog) → <strong>2G/GSM</strong> (suara digital & SMS) → <strong>3G/UMTS</strong> (internet mobile awal) → <strong>4G LTE</strong> (all-IP berkecepatan tinggi untuk streaming HD) → <strong>5G NR</strong> (kecepatan multi-Gbps, latensi sangat rendah ~1 ms, dan kapasitas perangkat IoT masif).</li>
        <li><strong>Komunikasi Satelit:</strong> Menggunakan orbit <strong>GEO</strong> (~35.786 km, cakupan sangat luas tetapi latensi ~250+ ms) maupun <strong>LEO</strong> (orbit rendah ~500–1.200 km seperti konstelasi satelit internet modern dengan latensi ~25–50 ms) untuk menjangkau daerah terpencil, laut, dan pegunungan.</li>
      </ul>

      <h3>Tabel Perbandingan Teknologi Nirkabel</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Teknologi</th>
              <th>Frekuensi Umum</th>
              <th>Jangkauan</th>
              <th>Kecepatan Data</th>
              <th>Kegunaan Utama</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Wi-Fi (6 / 7)</strong></td>
              <td>2,4 GHz, 5 GHz, 6 GHz</td>
              <td>30 – 100 m</td>
              <td>Hingga 9,6 Gbps (Wi-Fi 6) / ~46 Gbps (Wi-Fi 7)</td>
              <td>Internet rumah, kantor, kampus, streaming & cloud.</td>
            </tr>
            <tr>
              <td><strong>Bluetooth / BLE</strong></td>
              <td>2,4 GHz</td>
              <td>10 – 100 m</td>
              <td>1 – 3 Mbps (Classic) / ~2 Mbps (BLE)</td>
              <td>Audio TWS, keyboard nirkabel, smartwatch, sensor BLE.</td>
            </tr>
            <tr>
              <td><strong>NFC</strong></td>
              <td>13,56 MHz</td>
              <td>&lt; 10 cm</td>
              <td>106 – 424 kbps</td>
              <td>Pembayaran nirsentuh, kartu tol/akses pintu, pairing cepat.</td>
            </tr>
            <tr>
              <td><strong>RFID (UHF/HF)</strong></td>
              <td>125 kHz, 13,56 MHz, 860–960 MHz</td>
              <td>10 cm – 12 m</td>
              <td>Puluhan – ratusan kbps</td>
              <td>Pelacakan barang gudang, inventaris toko, sistem tol.</td>
            </tr>
            <tr>
              <td><strong>Zigbee</strong></td>
              <td>2,4 GHz (juga 868/915 MHz)</td>
              <td>10 – 100 m (mesh)</td>
              <td>20 – 250 kbps</td>
              <td>Lampu pintar, sensor pintu, termostat smart home.</td>
            </tr>
            <tr>
              <td><strong>LoRa</strong></td>
              <td>Sub-GHz (433 / 868 / 915 / 923 MHz)</td>
              <td>2 – 15+ km</td>
              <td>0,3 – 50 kbps</td>
              <td>Sensor pertanian pintar, meteran air/listrik, pelacakan ternak.</td>
            </tr>
            <tr>
              <td><strong>Seluler 4G / 5G</strong></td>
              <td>700 MHz – 3,5 GHz (& mmWave 24+ GHz)</td>
              <td>1 – 30 km (per sel)</td>
              <td>4G: ~100+ Mbps; 5G: hingga multi-Gbps</td>
              <td>Internet seluler luas, video real-time, kendaraan terhubung.</td>
            </tr>
            <tr>
              <td><strong>Satelit (LEO/GEO)</strong></td>
              <td>Ku-band / Ka-band (12 – 40 GHz)</td>
              <td>Cakupan global/regional</td>
              <td>Puluhan – ratusan Mbps</td>
              <td>Internet daerah 3T, maritim, penerbangan, penanggulangan bencana.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <figure class="diagram-box">
        <svg viewBox="0 0 680 210" width="100%" height="210" role="img" aria-label="Posisi teknologi nirkabel berdasarkan jangkauan dan kecepatan">
          <rect x="10" y="10" width="660" height="190" rx="16" fill="#19244e"/>
          <line x1="70" y1="165" x2="630" y2="165" stroke="#c4e7e5" stroke-width="2"/>
          <line x1="70" y1="30" x2="70" y2="165" stroke="#c4e7e5" stroke-width="2"/>
          <text x="350" y="190" text-anchor="middle" font-size="12" fill="#c4e7e5" font-weight="bold">Jangkauan (Pendek → Sangat Jauh)</text>
          <text x="36" y="100" text-anchor="middle" font-size="12" fill="#c4e7e5" font-weight="bold" transform="rotate(-90 36 100)">Kecepatan</text>

          <circle cx="120" cy="138" r="18" fill="#c4e7e5"/><text x="120" y="142" text-anchor="middle" font-size="11" fill="#19244e" font-weight="bold">NFC</text>
          <circle cx="195" cy="112" r="22" fill="#f59a1e"/><text x="195" y="116" text-anchor="middle" font-size="11" fill="#19244e" font-weight="bold">BLE</text>
          <circle cx="275" cy="65" r="28" fill="#f36b2e"/><text x="275" y="69" text-anchor="middle" font-size="12" fill="#19244e" font-weight="bold">Wi-Fi 7</text>
          <circle cx="425" cy="72" r="24" fill="#c4e7e5"/><text x="425" y="76" text-anchor="middle" font-size="11" fill="#19244e" font-weight="bold">5G</text>
          <circle cx="475" cy="138" r="22" fill="#f59a1e"/><text x="475" y="142" text-anchor="middle" font-size="11" fill="#19244e" font-weight="bold">LoRa</text>
          <circle cx="575" cy="96" r="24" fill="#f36b2e"/><text x="575" y="100" text-anchor="middle" font-size="11" fill="#19244e" font-weight="bold">Satelit</text>
        </svg>
        <figcaption>Gambar 6.1 Pemetaan kompromi antara jarak jangkauan dan kecepatan data pada teknologi nirkabel.</figcaption>
      </figure>

      <div class="callout-box">
        <h4>Contoh Nyata</h4>
        <p>Mengapa sensor kelembapan tanah di perkebunan sawit seluas 500 hektar memakai <strong>LoRa</strong> dan bukan Wi-Fi? Karena Wi-Fi hanya menjangkau puluhan meter dan menguras baterai dalam hitungan jam, sedangkan LoRa mampu mengirim data kecil sejauh beberapa kilometer dengan baterai tahan bertahun-tahun.</p>
      </div>

      <div class="callout-box callout-mango">
        <h4>Rangkuman Bab 6</h4>
        <p>Pemilihan teknologi nirkabel selalu mempertimbangkan kompromi antara kecepatan, jangkauan, dan konsumsi daya: NFC/RFID untuk identifikasi sangat dekat, BLE/Zigbee untuk perangkat hemat daya, Wi-Fi/5G untuk kecepatan tinggi, serta LoRa dan satelit untuk cakupan area sangat luas.</p>
      </div>
    `,
    latihan: [
      {
        tanya: "Teknologi nirkabel yang paling tepat untuk sistem pembayaran tap kartu e-money berjarak di bawah 10 cm adalah...",
        opsi: ["LoRa", "NFC", "Satelit GEO", "Wi-Fi 7"],
        benar: 1,
        bahas: "NFC bekerja pada 13,56 MHz dengan jangkauan kurang dari 10 cm sehingga aman untuk transaksi sentuh."
      },
      {
        tanya: "Fitur baru pada Wi-Fi 7 (IEEE 802.11be) yang memungkinkan perangkat mengirim dan menerima data melalui beberapa pita frekuensi sekaligus adalah...",
        opsi: ["Multi-Link Operation (MLO)", "WEP Encryption", "1G Analog Voice", "Chirp Spread Spectrum"],
        benar: 0,
        bahas: "Multi-Link Operation (MLO) merupakan inovasi utama Wi-Fi 7 untuk menggabungkan pita 2,4/5/6 GHz."
      },
      {
        tanya: "Manakah pasangan teknologi dan karakteristik yang BENAR?",
        opsi: ["LoRa: jarak jauh (km), kecepatan sangat rendah, hemat baterai", "NFC: jarak puluhan kilometer, streaming video 4K", "Satelit GEO: latensi di bawah 1 ms", "Zigbee: hanya bekerja dengan kabel UTP"],
        benar: 0,
        bahas: "LoRa dirancang sebagai LPWAN jarak jauh dan hemat energi dengan kecepatan data rendah."
      }
    ]
  },
  {
    id: 7,
    slug: "bab-7",
    judul: "Keamanan Jaringan Nirkabel",
    ringkasanSingkat: "Evolusi WEP, WPA, WPA2, WPA3, ancaman serangan umum, dan langkah pencegahannya.",
    estimasi: "13 menit",
    kontenHtml: `
      <p>Karena gelombang radio menyebar ke segala arah di luar dinding kantor atau rumah, keamanan jaringan nirkabel jauh lebih kritis daripada jaringan kabel. Data harus dienkripsi sebelum dipancarkan ke udara.</p>

      <h3>Evolusi Protokol Keamanan Wi-Fi</h3>
      <ul>
        <li><strong>WEP (Wired Equivalent Privacy – 1997):</strong> Menggunakan algoritma RC4 dengan <em>Initialization Vector (IV)</em> 24-bit yang terlalu pendek dan berulang. WEP kini sudah usang karena bisa ditembus hanya dalam beberapa menit.</li>
        <li><strong>WPA (Wi-Fi Protected Access – 2003):</strong> Solusi transisi yang menambahkan TKIP (<em>Temporal Key Integrity Protocol</em>) dan pengecekan integritas MIC, tetapi masih mewarisi dasar RC4 sehingga kini juga tidak disarankan.</li>
        <li><strong>WPA2 (2004):</strong> Mengganti RC4 dengan enkripsi kuat <strong>AES-CCMP</strong> (standar IEEE 802.11i). Masih sangat umum digunakan, namun mode Personal (PSK) rentan serangan kamus offline jika kata sandi lemah dan sempat terdampak celah <em>KRACK</em> (dapat ditambal lewat pembaruan firmware).</li>
        <li><strong>WPA3 (2018):</strong> Standar terbaru yang mengganti 4-way handshake lama dengan <strong>SAE (Simultaneous Authentication of Equals)</strong> sehingga kebal terhadap tebakan kata sandi offline, mewajibkan <em>Protected Management Frames (PMF)</em>, dan menyediakan <em>Forward Secrecy</em>.</li>
      </ul>

      <figure class="diagram-box">
        <svg viewBox="0 0 680 185" width="100%" height="185" role="img" aria-label="Garis waktu evolusi keamanan WEP ke WPA3">
          <rect x="10" y="10" width="660" height="165" rx="16" fill="#ffffff" stroke="#c4e7e5" stroke-width="2"/>
          <line x1="65" y1="92" x2="615" y2="92" stroke="#253c96" stroke-width="4"/>

          <rect x="35" y="42" width="120" height="62" rx="12" fill="#ffd9cc" stroke="#f36b2e" stroke-width="2"/>
          <text x="95" y="68" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" fill="#19244e">WEP</text>
          <text x="95" y="88" text-anchor="middle" font-size="11" fill="#19244e">RC4 (Sangat Lemah)</text>

          <rect x="195" y="42" width="120" height="62" rx="12" fill="#fde3b4" stroke="#f59a1e" stroke-width="2"/>
          <text x="255" y="68" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" fill="#19244e">WPA</text>
          <text x="255" y="88" text-anchor="middle" font-size="11" fill="#19244e">TKIP (Transisi)</text>

          <rect x="355" y="42" width="120" height="62" rx="12" fill="#c4e7e5" stroke="#253c96" stroke-width="2"/>
          <text x="415" y="68" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" fill="#19244e">WPA2</text>
          <text x="415" y="88" text-anchor="middle" font-size="11" fill="#19244e">AES-CCMP (Standar)</text>

          <rect x="515" y="42" width="130" height="62" rx="12" fill="#253c96"/>
          <text x="580" y="68" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" fill="#ffffff">WPA3</text>
          <text x="580" y="88" text-anchor="middle" font-size="11" fill="#f59a1e">SAE + PMF (Terkuat)</text>

          <text x="340" y="146" text-anchor="middle" font-size="12" fill="#19244e" font-weight="bold">Gunakan minimal WPA2-AES atau WPA3 agar lalu lintas udara terenkripsi aman.</text>
        </svg>
        <figcaption>Gambar 7.1 Evolusi standar keamanan Wi-Fi dari WEP yang rentan hingga WPA3.</figcaption>
      </figure>

      <h3>Ancaman Umum & Cara Pencegahan</h3>
      <ul>
        <li><strong>Evil Twin Access Point:</strong> Penyerang membuat hotspot palsu dengan nama (SSID) identik dengan Wi-Fi kafe atau kampus untuk memancing korban terhubung dan mencuri kredensial.</li>
        <li><strong>Packet Sniffing & Man-in-the-Middle (MITM):</strong> Penyerang menyadap atau memodifikasi paket data di jaringan terbuka tanpa enkripsi.</li>
        <li><strong>Deauthentication Attack:</strong> Mengirim paket palsu pemutus koneksi agar perangkat korban terlempar dari router asli lalu otomatis menyambung ke Evil Twin.</li>
      </ul>

      <div class="callout-box">
        <h4>Langkah Pencegahan Praktis</h4>
        <p><strong>Bagi Pengelola:</strong> Aktifkan WPA3 (atau WPA2-AES), matikan fitur WPS yang rentan brute-force PIN, buat jaringan terpisah (Guest Wi-Fi) untuk tamu, dan rutin perbarui firmware router.<br>
        <strong>Bagi Pengguna di Wi-Fi Publik:</strong> Pastikan situs memakai <strong>HTTPS</strong>, matikan koneksi otomatis (auto-join), gunakan <strong>VPN</strong> terpercaya saat mengakses data sensitif, dan hindari transaksi perbankan di hotspot terbuka tanpa pengaman.</p>
      </div>

      <div class="callout-box callout-mango">
        <h4>Rangkuman Bab 7</h4>
        <p>WEP dan WPA sudah tidak aman. Jaringan nirkabel modern wajib memakai WPA2-AES atau WPA3 (SAE), diiringi kewaspadaan terhadap hotspot palsu (Evil Twin) dan penyadapan di Wi-Fi publik.</p>
      </div>
    `,
    latihan: [
      {
        tanya: "Standar keamanan Wi-Fi terbaru yang menggunakan metode autentikasi SAE agar kebal terhadap serangan tebakan kata sandi offline adalah...",
        opsi: ["WEP", "WPA-TKIP", "WPA3", "Open Network"],
        benar: 2,
        bahas: "WPA3 memperkenalkan SAE (Simultaneous Authentication of Equals) yang jauh lebih aman dari serangan kamus offline."
      },
      {
        tanya: "Serangan di mana pelaku membuat hotspot tiruan dengan nama SSID sama persis seperti Wi-Fi kafe resmi disebut...",
        opsi: ["Evil Twin Attack", "Beamforming", "Frequency Hopping", "Line of Sight"],
        benar: 0,
        bahas: "Evil Twin meniru nama SSID jaringan sah untuk menjebak perangkat pengguna."
      },
      {
        tanya: "Tindakan pencegahan terbaik bagi pengguna saat terpaksa mengakses akun penting melalui Wi-Fi publik adalah...",
        opsi: ["Mematikan firewall komputer", "Menggunakan HTTPS dan VPN terpercaya", "Mengubah enkripsi menjadi WEP", "Membagikan password ke semua orang"],
        benar: 1,
        bahas: "HTTPS dan VPN mengenkripsi lalu lintas data dari ujung ke ujung meskipun melewati jaringan Wi-Fi publik."
      }
    ]
  },
  {
    id: 8,
    slug: "bab-8",
    judul: "Penerapan Sistem Nirkabel",
    ringkasanSingkat: "Aplikasi nyata di bidang IoT, Smart Home, Kesehatan, Transportasi, dan Industri.",
    estimasi: "12 menit",
    kontenHtml: `
      <p>Teknologi nirkabel bukan sekadar untuk membuka media sosial di ponsel. Kini hampir seluruh sektor modern bergantung pada sensor, aktuator, dan komunikasi tanpa kabel untuk bekerja otomatis dan efisien.</p>

      <h3>1. Internet of Things (IoT)</h3>
      <p>Jutaan sensor fisik saling terhubung mengumpulkan data lingkungan (suhu, kelembapan, kualitas udara, tinggi air sungai pencegah banjir) lalu mengirimkannya ke server cloud melalui Wi-Fi, LoRa, atau jaringan seluler NB-IoT/LTE-M.</p>

      <h3>2. Smart Home (Rumah Pintar)</h3>
      <p>Lampu otomatis, kunci pintu pintar, kamera CCTV nirkabel, dan pengatur suhu AC dikendalikan lewat smartphone menggunakan protokol Wi-Fi, Bluetooth Low Energy, Zigbee, atau standar <strong>Matter/Thread</strong> yang memungkinkan perangkat lintas merek saling berkomunikasi.</p>

      <h3>3. Kesehatan (Healthcare & WBAN)</h3>
      <p><em>Wireless Body Area Network (WBAN)</em> memanfaatkan sensor medis nirkabel seperti monitor detak jantung, oksimeter, dan sensor glukosa kontinu yang mengirim data pasien ke perawat secara real-time, serta mendukung layanan telemedisin di wilayah terpencil.</p>

      <h3>4. Transportasi Cerdas</h3>
      <p>Navigasi kendaraan mengandalkan sinyal satelit <strong>GPS/GNSS</strong>. Gerbang tol nirsentuh memakai <strong>RFID/NFC</strong>, sementara mobil modern mulai mengadopsi komunikasi <strong>V2X (Vehicle-to-Everything)</strong> agar kendaraan bisa saling bertukar peringatan pengereman mendadak atau kondisi lampu lalu lintas.</p>

      <h3>5. Industri 4.0 (Industrial IoT / IIoT)</h3>
      <p>Di pabrik dan gudang logistik, robot angkut otomatis (<em>AGV</em>) bergerak dipandu Wi-Fi industri atau <strong>Private 5G</strong> berlatensi sangat rendah. Sensor getaran nirkabel juga memantau kondisi mesin produksi 24 jam untuk mendeteksi kerusakan lebih awal (<em>predictive maintenance</em>).</p>

      <figure class="diagram-box">
        <svg viewBox="0 0 680 210" width="100%" height="210" role="img" aria-label="Peta ekosistem penerapan sistem nirkabel di 5 sektor">
          <rect x="10" y="10" width="660" height="190" rx="16" fill="#e7f6f5" stroke="#c4e7e5" stroke-width="2"/>
          <circle cx="340" cy="105" r="46" fill="#19244e"/>
          <text x="340" y="101" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" fill="#ffffff">Sistem</text>
          <text x="340" y="119" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" fill="#f59a1e">Nirkabel</text>

          <line x1="298" y1="86" x2="150" y2="55" stroke="#253c96" stroke-width="2.5"/>
          <rect x="40" y="30" width="130" height="42" rx="12" fill="#253c96"/>
          <text x="105" y="56" text-anchor="middle" font-size="13" fill="#ffffff" font-weight="bold">IoT & Lingkungan</text>

          <line x1="298" y1="126" x2="150" y2="155" stroke="#253c96" stroke-width="2.5"/>
          <rect x="40" y="136" width="130" height="42" rx="12" fill="#f59a1e"/>
          <text x="105" y="162" text-anchor="middle" font-size="13" fill="#19244e" font-weight="bold">Smart Home</text>

          <line x1="340" y1="59" x2="340" y2="38" stroke="#f36b2e" stroke-width="2.5"/>
          <rect x="275" y="18" width="130" height="32" rx="12" fill="#f36b2e"/>
          <text x="340" y="39" text-anchor="middle" font-size="13" fill="#19244e" font-weight="bold">Kesehatan (WBAN)</text>

          <line x1="382" y1="86" x2="520" y2="55" stroke="#253c96" stroke-width="2.5"/>
          <rect x="505" y="30" width="135" height="42" rx="12" fill="#f59a1e"/>
          <text x="572" y="56" text-anchor="middle" font-size="13" fill="#19244e" font-weight="bold">Transportasi / V2X</text>

          <line x1="382" y1="126" x2="520" y2="155" stroke="#253c96" stroke-width="2.5"/>
          <rect x="505" y="136" width="135" height="42" rx="12" fill="#253c96"/>
          <text x="572" y="162" text-anchor="middle" font-size="13" fill="#ffffff" font-weight="bold">Industri 4.0 (IIoT)</text>
        </svg>
        <figcaption>Gambar 8.1 Lima sektor utama penerapan sistem nirkabel di dunia nyata.</figcaption>
      </figure>

      <div class="callout-box">
        <h4>Contoh Nyata</h4>
        <p>Di gudang e-commerce modern, ratusan robot pengangkut barang berkomunikasi lewat <strong>Private 5G atau Wi-Fi industri</strong> tanpa kabel yang bisa terlindas roda, sementara setiap paket dipindai otomatis oleh gerbang <strong>RFID</strong> saat masuk ke truk pengiriman.</p>
      </div>

      <div class="callout-box callout-mango">
        <h4>Rangkuman Bab 8</h4>
        <p>Sistem nirkabel menjadi tulang punggung transformasi digital di bidang IoT, Smart Home, layanan kesehatan jarak jauh, transportasi cerdas, hingga otomasi pabrik Industri 4.0.</p>
      </div>
    `,
    latihan: [
      {
        tanya: "Jaringan sensor medis nirkabel yang dipasang di tubuh pasien (seperti pemantau detak jantung) disebut...",
        opsi: ["WAN", "WBAN (Wireless Body Area Network)", "GEO Satellite", "CAN Bus"],
        benar: 1,
        bahas: "WBAN dirancang khusus untuk sensor kesehatan yang menempel atau berada sangat dekat dengan tubuh manusia."
      },
      {
        tanya: "Teknologi komunikasi kendaraan yang memungkinkan mobil bertukar informasi dengan mobil lain maupun rambu lalu lintas adalah...",
        opsi: ["V2X (Vehicle-to-Everything)", "WEP", "AM Radio", "NFC-Only"],
        benar: 0,
        bahas: "V2X mencakup V2V (kendaraan ke kendaraan) dan V2I (kendaraan ke infrastruktur)."
      },
      {
        tanya: "Mengapa pabrik modern sering memilih Private 5G untuk mengendalikan robot gerak otonom (AGV)?",
        opsi: ["Karena latensinya sangat rendah, handal, dan bebas kabel fisik yang mengganggu pergerakan robot", "Karena 5G tidak butuh antena", "Karena kecepatannya di bawah 1 kbps", "Karena hanya bekerja saat offline"],
        benar: 0,
        bahas: "Private 5G menawarkan latensi rendah (URLLC) dan mobilitas mulus bagi robot bergerak."
      }
    ]
  }
];
