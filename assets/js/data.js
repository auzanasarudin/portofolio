/* ==========================================================================
   ISI SITUS — satu-satunya berkas yang perlu diubah untuk memperbarui konten.
   Setiap teks punya dua versi: L('Bahasa Indonesia', 'English').
   Tambah studi kasus, produk, jasa, sertifikat = tambah satu objek di daftar terkait.
   ========================================================================== */
(function () {
  'use strict';
  var L = function (id, en) { return { id: id, en: en }; };

  window.SITE = {
    updated: '2026-11-17',
    person: {
      name: 'Auzan Asarudin',
      email: 'auzanasar@gmail.com',
      linkedin: 'https://id.linkedin.com/in/auzan-asarudin-261585411',
      whatsapp: '',            // isi nomor format 62812xxxxxxx untuk menampilkan tombol WhatsApp
      photo: '',               // isi path foto (mis. assets/img/auzan.webp) untuk menampilkannya
      base: L('Bekasi, Jawa Barat · WIB (UTC+7)', 'Bekasi, West Java · UTC+7'),
      employerPublic: true,    // false = sembunyikan nama perusahaan saat ini
      employerName: 'PT Hitachi Construction Machinery Indonesia'
    },
    links: {
      laboru: 'https://auzanasarudin.github.io/laboru/',
      laboruPackages: 'https://auzanasarudin.github.io/laboru/paket.html',
      laboruInstagram: 'https://www.instagram.com/laboru_id',
      robotV1: 'https://auzanasarudin.github.io/monitoring-robot-1/',
      zonion: 'https://bit.ly/Z-ONION_LANDING_PAGE'
    },
    /* Situs resmi instansi. Dipakai di ticker, riwayat, pendidikan, dan penghargaan. */
    org: {
      smk: { name: 'SMKN 3 Buduran Sidoarjo', url: 'https://smkn3buduran.sch.id/' },
      lintech: { name: 'PT Lintech Duta Pratama', url: 'https://www.lintech.co.id/' },
      ispat: { name: 'PT Ispat Indo' },
      unesa: { name: 'Universitas Negeri Surabaya', url: 'https://unesa.ac.id/' },
      garnesa: { name: 'Garnesa Racing Team', url: 'https://www.instagram.com/garnesaracingteam/' },
      pal: { name: 'PT PAL Indonesia', url: 'https://www.pal.co.id/' },
      drb: { name: 'PT Duta Reka Bumi' },
      gen: { name: 'PT GEN Indonesia' },
      kawamura: { name: 'PT Kawamura Indah' },
      hcmi: { name: 'PT Hitachi Construction Machinery Indonesia', url: 'https://www.hitachi-cmid.com/' },
      shell: { name: 'Shell Eco-marathon', url: 'https://www.shellecomarathon.com/' },
      laboru: { name: 'LABORU', url: 'https://auzanasarudin.github.io/laboru/' }
    },
    /* Harga & link checkout LABORU dibaca dari Google Sheet ini (sama dengan landing page).
       Jika sheet tidak bisa dibaca, angka di bawah dipakai. */
    priceSheetId: '1SSruj8FmwkTDPRzwBfvzb2QyH2LoADte7cwcqZCXKOU',
    prices: {
      entry_work: [79000, 'https://lynk.id/auzanasar/rx7w59xzxrrr/checkout'], entry_habit: [79000, 'https://lynk.id/auzanasar/qd6m0lx9v0o4/checkout'], entry_finance: [79000, 'https://lynk.id/auzanasar/xd5p7qo80v3e/checkout'],
      core: [189000, 'https://lynk.id/auzanasar/2jpqkgkmmjyw/checkout'], ultimate: [289000, 'https://lynk.id/auzanasar/ggpo4l1gpz1l/checkout'], upgrade: [99000, 'https://lynk.id/auzanasar/znky59enpnn7/checkout'],
      r01: [35000, 'https://lynk.id/auzanasar/mly732rx38j4/checkout'], r02: [49000, 'https://lynk.id/auzanasar/8659wj0w9r12/checkout'], r03: [35000, 'https://lynk.id/auzanasar/xomwl2e870rg/checkout'],
      r05: [29000, 'https://lynk.id/auzanasar/8gwxkj19p3d9/checkout'], r06: [39000, 'https://lynk.id/auzanasar/og2vpyk2ojm0/checkout'], r07: [249000, 'https://lynk.id/auzanasar/wp6gd5g080dv/checkout'],
      r08: [149000, 'https://lynk.id/auzanasar/76pvd178vome/checkout'], r09: [49000, 'https://lynk.id/auzanasar/qv7nxdklvl7r/checkout']
    },

    /* ---------------- teks antarmuka ---------------- */
    t: {
      skip: L('Lewati ke isi', 'Skip to content'),
      nav: { karya: L('Karya', 'Work'), produk: L('Produk', 'Products'), jasa: L('Jasa', 'Services'), tentang: L('Tentang', 'About'), kontak: L('Kontak', 'Contact') },
      mode: { overview: L('Ringkas', 'Overview'), deep: L('Mendalam', 'Deep dive'), label: L('Kedalaman isi', 'Level of detail') },
      tb: { toDeep: L('Versi lengkap', 'Full version'), toOverview: L('Kembali ke versi ringkas', 'Back to the overview') },
      sec: {
        showcase: L('Sistem siap pakai untuk perusahaan', 'Ready-made systems for companies'),
        problems: L('Masalah yang biasa saya bereskan', 'Problems I usually fix'),
        problemsLead: L('Tiga keluhan yang paling sering saya dengar di pabrik, dan alat yang saya buat untuk masing-masing.', 'The three complaints I hear most on the shop floor, and the tool I built for each.'),
        work: L('Studi kasus', 'Case studies'),
        workLead: L('Tiga alat yang lahir dari pekerjaan sehari-hari. Versi di sini saya bangun ulang dari nol dengan data contoh, menjadi bisa langsung dicoba.', 'Three tools that came out of daily work. I rebuilt the versions here from scratch on sample data, so you can try them right away.'),
        more: L('Karya lain', 'Other work'),
        products: L('Produk digital', 'Digital products'),
        productsLead: L('Saya jual dengan merek LABORU. Sekali bayar, bisa dipakai offline.', 'Sold under the LABORU brand. Pay once, use offline.'),
        pipeline: L('Sedang saya siapkan untuk pabrik', 'Coming for factories'),
        services: L('Jasa untuk perusahaan dan perorangan', 'Services for companies and individuals'),
        servicesLead: L('Saya kerjakan sendiri, saya ajari langsung, atau saya dampingi sampai selesai. Pilih kategori untuk melihat jasa, isi paket, dan harganya.', 'I do the work, teach you directly, or stay with you until it is done. Pick a category to see the services, what each package includes and the price.'),
        contactLead: L('Ceritakan masalahnya dalam dua-tiga kalimat. Saya balas dengan gambaran cara mengerjakan, perkiraan waktu, dan kisaran biaya. Belum ada kewajiban apa pun.', 'Describe the problem in two or three sentences. I’ll reply with an approach, a time estimate and a price range. No commitment yet.'),
        caps: L('Kemampuan', 'Capabilities'),
        capsLead: L('Disusun seperti Bill of Material: tiap baris ada buktinya dan seberapa sering saya memakainya.', 'Laid out like a BOM: each line has its evidence and how often I actually use it.'),
        path: L('Jalur keahlian', 'Skill path'),
        method: L('Cara saya bekerja', 'How I work'),
        research: L('Riset S2', 'Master’s research'),
        history: L('Riwayat kerja dan magang', 'Work and internship history'),
        edu: L('Pendidikan', 'Education'),
        certs: L('Pelatihan dan sertifikat', 'Training and certificates'),
        certsNote: L('Salinan sertifikat saya kirim jika diminta.', 'Copies of certificates are available on request.'),
        orgs: L('Organisasi dan kegiatan', 'Organisations and activities'),
        story: L('Cerita singkat', 'The short story'),
        catalog: L('Katalog produk lengkap', 'Full product catalogue'),
        faq: L('Yang biasa ditanyakan', 'Frequently asked')
      },
      btn: {
        demo: L('Coba demonya', 'Try the demo'), demoSvc: L('Coba demo', 'Try the demo'), buy: L('Lihat harga', 'See prices'), prices: L('Lihat harga', 'See prices'), ask: L('Tanyakan', 'Ask about it'), quote: L('Minta penawaran', 'Ask for a quote'),
        notify: L('Kabari saya saat rilis', 'Tell me when it ships'), open: L('Buka situs', 'Open site'), copy: L('Salin', 'Copy'), copied: L('Tersalin', 'Copied'),
        sendMail: L('Kirim lewat email', 'Send by email'), copyBrief: L('Salin ringkasan', 'Copy the brief'), askLabo: L('Tanya Labo dulu', 'Ask Labo first')
      },
      lbl: {
        from: L('mulai', 'from'), duration: L('Durasi', 'Duration'), forWho: L('Untuk', 'For'), limits: L('Batasan', 'Limits'), example: L('Contoh hasil', 'Example'),
        context: L('Konteks', 'Context'), problem: L('Masalah', 'Problem'), approach: L('Pendekatan', 'Approach'), arch: L('Alur data', 'Data flow'), stack: L('Teknologi', 'Stack'), status: L('Status', 'Status'), data: L('Catatan data', 'Data note'),
        built: L('Sudah dibangun', 'Built'), progress: L('Sedang dibangun', 'In progress'), research: L('Riset', 'Research'), planned: L('Direncanakan', 'Planned'),
        prep: L('Sedang disiapkan', 'In preparation'), wip: L('Sedang dibangun', 'In progress'), price: L('Harga', 'Price'), product: L('Produk', 'Product'), no: L('No', 'No'), cap: L('Kemampuan', 'Capability'), evidence: L('Bukti', 'Evidence'), level: L('Tingkat', 'Level'),
        year: L('Tahun', 'Year'), what: L('Peran', 'Role'), demoNote: L('Demo memakai data sintetis', 'Demo runs on synthetic data'), priceNote: L('Daftar harga lengkap ada di halaman Harga, dibuka saat Anda membutuhkannya.', 'The full price list lives on the Prices page, whenever you need it.'),
        idr: L('', ''),
        site: L('Situs resmi', 'Official site')
      },
      form: {
        name: L('Nama', 'Name'), org: L('Perusahaan / usaha', 'Company / business'), topic: L('Yang ingin dibereskan', 'What needs fixing'), msg: L('Ceritakan singkat', 'Tell me briefly'),
        ph: L('Contoh: laporan produksi harian masih diketik ulang dari 12 mesin, makan 2 jam sehari.', 'Example: the daily production report is retyped from 12 machines and takes 2 hours a day.'),
        topics: [L('Dashboard produksi / OEE', 'Production / OEE dashboard'), L('Otomasi Excel atau laporan', 'Excel or report automation'), L('Struktur Bill of Material / perubahan engineering', 'BOM structure / engineering changes'), L('Analisis robot pengelasan atau mesin', 'Welding robot or machine analysis'), L('Estimasi biaya dan waktu proses', 'Cost and process-time estimation'), L('Rekrutmen / peluang kerja', 'Hiring / a job opportunity'), L('Produk LABORU', 'LABORU products'), L('Lainnya', 'Something else'), L('Rapikan bengkel / UMKM (5S)', 'Workshop / small business tidy-up (5S)'), L('Persiapan audit ISO', 'ISO audit preparation'), L('LABORU ERP untuk bengkel', 'LABORU ERP for workshops'), L('Smart monitoring mesin', 'Smart machine monitoring'), L('Reverse engineering part / jig', 'Part / jig reverse engineering')],
        emailLbl: L('Atau tulis langsung ke', 'Or write directly to'), need: L('Isi nama dan ceritanya dulu, ya.', 'Add your name and a short description first.'),
        subject: L('Pesan dari situs portofolio', 'Message from the portfolio site')
      },
      foot: {
        note: L('Semua demo memakai data sintetis. Tidak ada data, gambar kerja, atau nama part dari perusahaan mana pun.', 'All demos run on synthetic data. No data, drawings or part names from any company are used.'),
        top: L('Kembali ke atas', 'Back to top')
      }
    },

    /* ---------------- masalah -> bukti ---------------- */
    problems: [
      { q: L('“Customer minta lebih cepat. Bisa atau tidak, dan harganya harus naik berapa?”', '“The customer wants it sooner. Can we do it, and how much more should we charge?”'),
        a: L('Riwayat proyek dan jumlah orang yang benar-benar hadir hari ini dipakai untuk menjawab: berapa hari, berapa biaya, dan berapa tambahan harga kalau dipercepat.', 'Past projects and the people actually present today answer it: how many days, what it costs, and how much more to charge for a rush.'), to: 'work-system' },
      { q: L('“Drawing sudah direvisi, tapi barangnya belum sampai gudang. Nyangkut di mana?”', '“The drawing was revised, but the part still hasn’t reached the warehouse. Where is it stuck?”'),
        a: L('Satu papan yang menunjukkan perubahan itu sedang di meja siapa, sudah berapa hari, dan apa yang perlu diputuskan di rapat minggu ini.', 'One board showing whose desk the change is on, for how many days, and what this week’s meeting needs to decide.'), to: 'bom-engineering' },
      { q: L('“Bikin MBOM dari EBOM itu makan setengah hari di Excel, setiap model.”', '“Turning the EBOM into an MBOM eats half a day in Excel, for every model.”'),
        a: L('Aturan make, buy, dan phantom cukup ditulis sekali. Setelah itu MBOM keluar dalam hitungan detik, dan setiap baris ada alasannya.', 'Write the make, buy and phantom rules once. After that the MBOM comes out in seconds, and every line says why.'), to: 'bom-engineering' },
      { q: L('“Robot las sering berhenti. Tapi kalau ditanya penyebab terbesarnya, jawaban tiap orang beda.”', '“Our welding robots stop a lot. Ask for the biggest cause and everyone gives a different answer.”'),
        a: L('Log alarm diolah jadi OEE dan urutan penyebab berhenti menurut jam yang hilang, ditambah perkiraan kapan consumable perlu diganti.', 'Alarm logs become OEE and a ranking of stop causes by hours lost, plus a forecast of when consumables need changing.'), to: 'robot-welding' }
    ],

    cases: [
      {
        id: 'work-system', demo: 'demos/work-system/index.html', img: 'assets/img/case-work-system', name: 'LABORU Work System',
        title: L('Satu sistem dari order masuk sampai uang diterima', 'One system from incoming order to cash received'),
        kicker: L('Klien uji coba pertama · pabrik peralatan material handling', 'First trial client · material-handling equipment plant'),
        summary: L('Enam belas tahap, dari inquiry sampai pembayaran, dipegang 16 bagian berbeda. Jam masuk karyawan ikut menentukan kapasitas hari itu, kapasitas menentukan jadwal, dan jadwal menentukan kapan uang masuk. Di atasnya ada estimasi harga untuk nego, meeting mingguan, persiapan audit ISO, dan WhatsApp untuk orang produksi.', 'Sixteen stages, from inquiry to payment, held by 16 different departments. Clock-in times decide the day’s capacity, capacity decides the schedule, and the schedule decides when money comes in. On top sit price estimates for negotiation, the weekly meeting, ISO audit prep and WhatsApp for the shop floor.'),
        bullets: [L('Absensi cukup jam masuk dan pulang. Pola datang mepet dan tanda lelah terbaca sendiri', 'Attendance needs only clock-in and clock-out. Last-minute arrivals and signs of fatigue show up on their own'), L('Estimasi hari, biaya, dan harga percepatan dari riwayat proyek', 'Days, cost and rush pricing estimated from past projects'), L('Paket dokumen audit ISO 9001 dan 45001 dalam satu klik', 'ISO 9001 and 45001 audit documents in one click')],
        context: L('Pabriknya membuat lifter, conveyor, dan mesin khusus sesuai pesanan. Ada 16 bagian, dari marketing sampai satpam. WiFi cuma ada di area kantor, jadi orang produksi lebih banyak berkabar lewat grup WhatsApp.', 'The plant builds lifters, conveyors and special machines to order. There are 16 departments, from marketing to security. WiFi only reaches the office, so the shop floor mostly talks through WhatsApp groups.'),
        problem: L('Direktur susah menjawab tiga pertanyaan sekaligus: order mana yang bakal telat, kapan uangnya masuk, dan berapa harga yang masih aman kalau customer minta lebih cepat. Datanya sebenarnya ada, cuma tercecer di buku absen, grup WA, dan Excel masing-masing bagian.', 'The director struggled to answer three questions at once: which orders will be late, when the money arrives, and what price is still safe if the customer wants it sooner. The data existed, scattered across the attendance book, WhatsApp groups and each department’s Excel.'),
        approach: [L('Memetakan alur order jadi 16 tahap. Setiap tahap punya pemilik dan durasi standar.', 'Map the order flow into 16 stages, each with an owner and a standard duration.'), L('Meminta input sesedikit mungkin: jam masuk, jam pulang, dan satu klik “selesai” per tahap (bisa lewat WA).', 'Ask for as little input as possible: clock-in, clock-out and one “done” click per stage (WhatsApp works too).'), L('Menghitung sisanya: kondisi orang, kapasitas tiap bagian, jadwal, hambatan antarbagian, dan arus kas.', 'Compute the rest: people’s condition, each department’s capacity, the schedule, cross-department blockers and cash flow.'), L('Memakai riwayat proyek untuk nego: harga normal, batas bawah, dan opsi percepatan lengkap dengan biayanya.', 'Use project history for negotiation: a normal price, a floor, and rush options with their cost.'), L('Menjalankan di server lokal pabrik (NAS), jadi datanya tidak keluar gedung.', 'Run it on the plant’s own server (a NAS), so the data stays in the building.')],
        arch: [L('Jam masuk, WhatsApp, klik selesai', 'Clock-in, WhatsApp, done clicks'), L('Mesin kondisi & kapasitas', 'Condition and capacity engine'), L('Jadwal, kas, hambatan', 'Schedule, cash, blockers'), L('Dashboard, nego, ISO, meeting', 'Dashboard, negotiation, ISO, meeting')],
        stack: ['HTML', 'CSS', 'JavaScript', 'three.js', 'pdf-lib', 'Node.js', 'WhatsApp Cloud API'],
        status: [[L('Aplikasi lengkap dan server lokal', 'Full app and local server'), 'built'], [L('Uji coba 3 bulan di pabrik klien', '3-month trial at the client plant'), 'progress'], [L('Bot WhatsApp tersambung ke nomor resmi', 'WhatsApp bot on an official number'), 'planned']],
        limits: L('Identitas klien, nama produk, dan semua angka di demo disamarkan atau dibangkitkan acak. Nama karyawan diganti huruf. Tidak ada data asli pabrik.', 'The client’s identity, product names and every number in the demo are masked or randomly generated. Employee names are replaced with letters. No real plant data is used.')
      },
      {
        id: 'robot-welding', demo: 'demos/robot-welding/index.html', img: 'assets/img/case-robot-welding', name: 'Robot Welding Monitoring',
        title: L('Sel robot las dalam 3D, lengkap dengan prediksinya', 'Welding robot cells in 3D, with predictions'),
        kicker: L('Monitoring produksi, 3D & pemeliharaan prediktif', 'Production monitoring, 3D and predictive maintenance'),
        summary: L('Log siklus dan alarm robot las diolah jadi layout pabrik 3D yang hidup, robot 3D yang bisa memutar program las, OEE dan peringkat penyebab berhenti, serta prediksi kapan consumable perlu diganti dan berapa jam stop time minggu depan.', 'Welding robot cycle and alarm logs become a live 3D plant layout, a 3D robot that replays the weld program, OEE and a ranking of stop causes, plus predictions of when consumables need changing and how many stop hours to expect next week.'),
        bullets: [L('Layout pabrik 3D: status tiap robot terlihat langsung di posisinya', '3D plant layout: each robot’s status shown where it stands'), L('Robot 3D + simulasi program las di benda kerja', '3D robot + weld program simulation on the workpiece'), L('Prediksi consumable dan stop time: tiga model dibandingkan dengan galat MAE', 'Consumable and stop-time prediction: three models compared by MAE')],
        context: L('Setiap hari sel robot las menghasilkan riwayat siklus dan alarm. Datanya jarang dibaca karena masih mentah, terpisah per mesin, dan tidak terlihat hubungannya dengan posisi robot di lantai produksi.', 'Welding robot cells produce cycle and alarm history every day. It is rarely read because it is raw, split per machine, and disconnected from where each robot sits on the floor.'),
        problem: L('Semua orang merasa robotnya sering berhenti. Tapi tanpa urutan penyebab, definisi yang disepakati, dan perkiraan ke depan, perbaikan jadi tebak-tebakan dan penggantian consumable selalu terlambat.', 'Everyone feels the robots stop a lot. Without ranked causes, agreed definitions and a look ahead, improvement is guesswork and consumables are always changed too late.'),
        approach: [L('Menyepakati definisi: waktu terencana, operasi, alarm, menunggu.', 'Agree the definitions: planned, operating, alarm and waiting time.'), L('Menempatkan tiap robot di layout 3D, warnanya mengikuti status terakhir.', 'Place every robot in a 3D layout, coloured by its latest status.'), L('Memutar ulang program las pada model robot 3D untuk mengecek jalur dan waktu siklus.', 'Replay the weld program on a 3D robot model to check the path and cycle time.'), L('Memeringkat alarm menurut jam yang hilang, bukan jumlah kejadian.', 'Rank alarms by hours lost, not by event count.'), L('Membandingkan model linear, kuadratik, dan Holt untuk memprediksi umur consumable dan stop time.', 'Compare linear, quadratic and Holt models to predict consumable life and stop time.')],
        arch: [L('Log kontroler robot (CSV / SQL)', 'Robot controller logs (CSV / SQL)'), L('Pembersihan dan agregasi harian', 'Cleaning and daily aggregation'), L('Metrik + model prediksi', 'Metrics + prediction models'), L('Layout 3D, robot 3D, dashboard', '3D layout, 3D robot, dashboard')],
        stack: ['HTML', 'CSS', 'JavaScript', 'three.js', 'SVG', 'SQL', 'Python'],
        status: [[L('Dashboard, layout 3D, robot 3D', 'Dashboard, 3D layout, 3D robot'), 'built'], [L('Prediksi consumable dan stop time (statistik)', 'Consumable and stop-time prediction (statistical)'), 'built'], [L('Model prakiraan umur (LSTM), bagian dari tesis S2', 'Remaining-life model (LSTM), part of my master’s thesis'), 'research']],
        limits: L('Pabrik, lini, dan produk di demo ini fiktif (motor listrik). Semua angka dibangkitkan acak. Nama robot, kode alarm, dan hasil prediksi bukan data pabrik mana pun. Angka hasil kerja nyata tidak saya tampilkan sebelum metode ukurnya terdokumentasi.', 'The plant, lines and product in this demo are fictional (electric motorcycles). Every number is randomly generated. Robot names, alarm codes and predictions are not from any plant. I do not publish real results before the measurement method is documented.')
      },
      {
        id: 'facility-workshop', demo: 'demos/facility-workshop/index.html', img: 'assets/img/case-facility-workshop', name: 'Facility & Workshop',
        title: L('Jig, tooling, dan workshop dalam satu alur', 'Jigs, tooling and the workshop in one flow'),
        kicker: L('Manajemen fasilitas produksi', 'Production facility management'),
        summary: L('Setiap jig dan fasilitas produksi punya riwayat: drawing, approval, kalibrasi, dan work order perbaikan. Drawing bisa dilihat dalam 3D dengan area kritis yang ditandai sebelum disetujui, dan jadwal kalibrasi mengingatkan sendiri sebelum jatuh tempo.', 'Every jig and production facility has a history: drawing, approval, calibration and repair work orders. Drawings open in 3D with critical areas marked before approval, and the calibration schedule warns before anything falls due.'),
        bullets: [L('Approval drawing 3D: area kritis ditandai dan dicek sebelum tanda tangan', '3D drawing approval: critical areas marked and checked before sign-off'), L('Kalibrasi dan masa pakai: jatuh tempo terlihat jauh hari', 'Calibration and service life: due dates visible well ahead'), L('Work order workshop dari permintaan sampai selesai', 'Workshop work orders from request to done')],
        context: L('Jig las, lifting, dan tooling dibuat dan dirawat oleh workshop internal. Drawing, hasil approval, dan catatan kalibrasinya biasanya tersebar di folder, kertas, dan chat.', 'Welding jigs, lifting gear and tooling are built and maintained by an in-house workshop. Their drawings, approvals and calibration records usually live across folders, paper and chat.'),
        problem: L('Saat jig bermasalah, sulit menjawab: drawing revisi mana yang dipakai, kapan terakhir dikalibrasi, dan perbaikannya sedang di tangan siapa.', 'When a jig goes wrong it is hard to say which drawing revision is in use, when it was last calibrated, and who is handling the repair.'),
        approach: [L('Satu kartu per fasilitas: nomor, model, fungsi, lokasi, status.', 'One card per facility: number, model, function, location, status.'), L('Approval drawing dengan tampilan 3D dan daftar area kritis.', 'Drawing approval with a 3D view and a list of critical areas.'), L('Jadwal kalibrasi dan masa pakai yang mengingatkan sebelum jatuh tempo.', 'A calibration and service-life schedule that warns before due dates.'), L('Work order workshop dengan prioritas dan beban kerja per orang.', 'Workshop work orders with priority and workload per person.')],
        arch: [L('Data fasilitas + drawing', 'Facility data + drawings'), L('Approval 3D + area kritis', '3D approval + critical areas'), L('Kalibrasi, masa pakai, WO', 'Calibration, service life, WOs'), L('Ringkasan dan laporan', 'Summary and reports')],
        stack: ['HTML', 'CSS', 'JavaScript', 'three.js', 'localStorage'],
        status: [[L('Aplikasi offline di browser', 'Offline browser app'), 'built'], [L('Demo publik dengan data contoh', 'Public demo on sample data'), 'built'], [L('Sinkron ke server bersama', 'Sync with a shared server'), 'planned']],
        limits: L('Nomor fasilitas, drawing, nama orang, dan semua angka di demo ini dibangkitkan acak untuk pabrik motor listrik fiktif. Tidak ada data perusahaan.', 'Facility numbers, drawings, people and every number in this demo are generated for a fictional electric-motorcycle plant. No company data is used.')
      },
      {
        id: 'bom-engineering', demo: 'demos/bom-engineering/index.html', img: 'assets/img/case-bom-engineering', name: 'BOM Engineering',
        title: L('Bill of Material, rapat perubahan, dan estimasi proses dari model 3D', 'Bill of Material, change meetings and process estimates from 3D models'),
        kicker: L('Data engineering, struktur produk & costing', 'Engineering data, product structure and costing'),
        summary: L('Satu aplikasi untuk tim Engineering: CBOM → EBOM → MBOM, rapat perubahan engineering mingguan, layout pabrik 3D, dan estimasi pengelasan, pengecatan, serta machining yang dihitung langsung dari model 3D part.', 'One app for an Engineering team: CBOM → EBOM → MBOM, the weekly engineering change meeting, a 3D plant layout, and welding, painting and machining estimates computed straight from the part’s 3D model.'),
        bullets: [L('Estimasi deposit las, luas cat, dan waktu machining dari model 3D', 'Weld deposit, paint area and machining time estimated from the 3D model'), L('Layout pabrik 3D: area, work center, dan aliran unit', '3D plant layout: areas, work centres and unit flow'), L('Generator MBOM dan mode rapat perubahan dengan rekap', 'MBOM generator and a change-meeting mode with recap')],
        context: L('Desain menyusun struktur produk menurut fungsinya, produksi butuh menurut cara membuatnya. Di saat yang sama, setiap perubahan drawing harus dirapatkan, dan setiap part baru butuh estimasi waktu dan biaya proses.', 'Design structures a product by function; production needs it by how it is built. Meanwhile every drawing change has to go through a meeting, and every new part needs a process time and cost estimate.'),
        problem: L('Konversi BOM, status perubahan, dan estimasi proses dikerjakan di file terpisah, bergantung pada satu-dua orang, dan sulit dibuktikan ketika hasilnya dipertanyakan.', 'BOM conversion, change status and process estimates live in separate files, depend on one or two people, and are hard to defend when questioned.'),
        approach: [L('Menulis aturan make / buy / phantom sebagai daftar yang bisa dibaca dan dicatat di tiap baris MBOM.', 'Write make / buy / phantom rules as a readable list, recorded on every MBOM line.'), L('Membaca model 3D part untuk menghitung panjang las, luas permukaan cat, dan volume buang machining.', 'Read the part’s 3D model to compute weld length, paint surface area and machining removal volume.'), L('Menyusun layout pabrik 3D dari daftar area dan work center.', 'Build the 3D plant layout from the list of areas and work centres.'), L('Mode rapat: agenda, keputusan, dan rekap siap kirim. Orang tetap yang menekan kirim.', 'Meeting mode: agenda, decisions and a recap ready to send. A person still presses send.')],
        arch: [L('CBOM, EBOM, model 3D part', 'CBOM, EBOM, 3D part models'), L('Mesin aturan + kalkulator proses', 'Rule engine + process calculator'), L('MBOM, estimasi, layout 3D', 'MBOM, estimates, 3D layout'), L('Rapat, rekap, ekspor Excel', 'Meeting, recap, Excel export')],
        stack: ['HTML', 'CSS', 'JavaScript', 'three.js', 'ExcelJS', 'CSV'],
        status: [[L('Alat offline di browser yang membaca dan menulis Excel', 'Offline browser tool that reads and writes Excel'), 'built'], [L('Estimasi proses dari model 3D', 'Process estimates from 3D models'), 'built'], [L('Akurasi estimasi terhadap waktu aktual', 'Estimate accuracy against actual times'), 'research']],
        limits: L('Produk (motor listrik), kode item, aturan, model 3D, dan semua angka di demo ini fiktif. Estimasi proses memakai asumsi tertulis di layar, bukan standar pabrik mana pun.', 'The product (electric motorcycles), item codes, rules, 3D models and every number in this demo are fictional. Process estimates use assumptions shown on screen, not any plant’s standards.')
      }
    ],
    more: [
      { name: L('Tiga alat gratis untuk karyawan pabrik', 'Three free tools for plant staff'), tag: 'Gratis',
        text: L('Design Engineer Harian (drawing, revisi, log jam, kalkulator berat), HRD Absensi (cukup jam masuk dan pulang), dan Marketing Pipeline (inquiry sampai follow-up). Ringan, offline, bisa dipakai terus.', 'Design Engineer Daily (drawings, revisions, hours, weight calculator), HR Attendance (clock-in and clock-out only) and Marketing Pipeline (inquiry to follow-up). Light, offline, free to keep using.'), href: 'demos/work-system/tools/design-engineer.html', cta: 'open' },
      { name: L('Estimasi biaya & waktu proses manufaktur', 'Manufacturing cost and process-time estimation'), tag: 'Costing',
        text: L('Lembar kerja untuk menghitung waktu dan biaya consumable proses pengelasan, machining, painting, dan assembly di proyek baru. Asumsinya tertulis, menjadi bisa ditelusuri ulang.', 'Worksheets that estimate time and consumable cost for welding, machining, painting and assembly on new projects. The assumptions are written down, so they can be traced.'), href: '#kontak', cta: 'ask' },
      { name: L('LABORU: ekosistem produk digital', 'LABORU: a digital product ecosystem'), tag: 'Product',
        text: L('Game produktivitas pixel-art, toolkit Excel/Sheets, ebook, dan sistem dokumen perusahaan. Produk, landing page, dan alur jualannya saya rancang sendiri.', 'A pixel-art productivity game, Excel/Sheets toolkits, ebooks and company document systems. I designed the products, the landing page and the sales flow myself.'), link: 'laboru', cta: 'open' },
      { name: L('Z-ONION: landing page ekspor bawang', 'Z-ONION: an onion export landing page'), tag: 'Web',
        text: L('Identitas merek, katalog, profil perusahaan, dan landing page untuk pembeli luar negeri.', 'Brand identity, catalogue, company profile and a landing page for overseas buyers.'), link: 'zonion', cta: 'open' },
      { name: L('Monitoring robot pengelasan, versi pertama', 'Welding robot monitoring, first version'), tag: 'Dashboard',
        text: L('Dashboard yang menjadi cikal bakal Robot Welding Monitoring. Awalnya Excel interaktif, lalu saya pindahkan ke web.', 'The dashboard Robot Welding Monitoring grew out of. It started as an interactive Excel file before I moved it to the web.'), link: 'robotV1', cta: 'open' },
      { name: L('Labo: asisten tim Engineering', 'Labo: an Engineering team assistant'), tag: 'AI · WIP', wip: true,
        text: L('Asisten lokal untuk tugas-tugas tim Engineering: dari menjawab pertanyaan proses sampai menyiapkan laporan. Datanya tetap di komputer sendiri.', 'A local assistant for Engineering team tasks, from answering process questions to drafting reports. The data stays on the local machine.') }
    ],

    /* ---------------- produk ---------------- */
    featured: {
      name: 'LABORU Level Up', img: 'assets/img/laboru-lobby.webp', img2: 'assets/img/laboru-quest.webp',
      text: L('Sistem naik level untuk karyawan. Tugas menjadi quest, kebiasaan dilacak, uang dicatat. Dimainkan seperti game kantor pixel, offline di Android, iPhone, dan laptop.', 'A level-up system for employees. Tasks become quests, habits are tracked, money is logged. It plays like a pixel office game, offline on Android, iPhone and laptop.'),
      tiers: [{ k: 'core', name: 'Core', sub: L('Sistem pribadi: kerja, kebiasaan, keuangan', 'Personal system: work, habits, money') }, { k: 'ultimate', name: 'Ultimate', sub: L('Core + versi PRO, ebook, dan sistem perusahaan', 'Core + PRO version, ebooks and company systems') }],
      cta: L('Coba demo dan lihat paket', 'Try the demo and see the packages')
    },
    products: [
      { k: 'r07', name: 'Company Preparation System', img: 'assets/img/laboru-hub.webp', who: L('Pemilik usaha, tim QA', 'Business owners, QA teams'), text: L('Hub dokumen perusahaan: SOP, document control, audit & CAPA, procurement, KPI.', 'A company document hub: SOPs, document control, audit and CAPA, procurement, KPIs.') },
      { k: 'r08', name: 'Company Improvement System', who: L('Pemimpin tim', 'Team leads'), text: L('Kerangka perbaikan perusahaan dengan roadmap 90 hari.', 'A company improvement framework with a 90-day roadmap.') },
      { k: 'r09', name: 'Ebook From Zero to Financial Freedom Vol.1', img: 'assets/img/laboru-ebook.webp', who: L('Karyawan', 'Employees'), text: L('Ensiklopedia pixel-art tentang membangun ulang diri dan keuangan.', 'A pixel-art encyclopedia on rebuilding yourself and your finances.') },
      { k: 'entry_work', name: 'Entry · Work Toolkit', who: L('Karyawan', 'Employees'), text: L('Toolkit Excel & Google Sheets untuk pekerjaan dan karier.', 'An Excel and Google Sheets toolkit for work and career.') },
      { k: 'entry_habit', name: 'Entry · Habit Toolkit', who: L('Siapa saja', 'Anyone'), text: L('Pelacak kebiasaan dan tugas mingguan.', 'A habit and weekly task tracker.') },
      { k: 'entry_finance', name: 'Entry · Finance Toolkit', who: L('Siapa saja', 'Anyone'), text: L('Anggaran, pelunasan utang, dan pencatatan aset.', 'Budgeting, debt payoff and asset tracking.') },
      { k: 'r01', name: 'CV ATS Pack (180 template)', who: L('Pencari kerja', 'Job seekers'), text: L('Template CV ramah ATS.', 'ATS-friendly CV templates.') },
      { k: 'r02', name: 'Creative CV & Portfolio Pack (360 template)', who: L('Pencari kerja', 'Job seekers'), text: L('CV kreatif dan template portofolio.', 'Creative CVs and portfolio templates.') },
      { k: 'r03', name: 'Cover Letter & Email Lamaran Pack (360 template)', who: L('Pencari kerja', 'Job seekers'), text: L('Surat lamaran dan badan email siap pakai.', 'Ready-to-use cover letters and application emails.') },
      { k: 'r05', name: 'LABO Asisten (Companion App)', who: L('Siapa saja', 'Anyone'), text: L('Peliharaan virtual yang menemani rutinitas harian.', 'A virtual pet that keeps your daily routine company.') },
      { k: 'r06', name: 'Ebook Level Up Diri', who: L('Karyawan', 'Employees'), text: L('Panduan pengembangan diri bergaya pixel.', 'A pixel-style self-development guide.') },
      { k: 'upgrade', name: 'Upgrade Core → Ultimate', who: L('Pemilik Core', 'Core owners'), text: L('Naik ke Ultimate tanpa membeli ulang.', 'Move up to Ultimate without buying again.') }
    ],
    homeProducts: ['r07', 'r08'],
    /* Produk sistem perusahaan yang punya demo dashboard */
    showcase: [
      { k: 'ws', name: L('LABORU Work System: Pabrik Terhubung', 'LABORU Work System: Connected Plant'), img: 'assets/img/g/ws-overview.webp', demo: 'demos/work-system/index.html', priceTxt: L('Lihat harga', 'See prices'), href: 'harga/#ws',
        text: L('Untuk pabrik make-to-order yang semua bagiannya ingin tersambung: order, absensi, gudang, keuangan, meeting, dan dokumen ISO. Input dibuat sesedikit mungkin, olahannya yang banyak. Bisa jalan di server lokal, dan orang produksi cukup pakai WhatsApp.', 'For make-to-order plants that want every department connected: orders, attendance, warehouse, finance, meetings and ISO documents. Input is kept minimal; the processing does the heavy lifting. It runs on a local server, and the shop floor only needs WhatsApp.'),
        bullets: [L('Estimasi & nego by data: hari, biaya, harga normal, batas bawah, harga percepatan', 'Data-driven estimates: days, cost, normal price, floor and rush price'), L('Kondisi orang dari jam masuk/pulang → kapasitas → jadwal → kas', 'People’s condition from clock-in/out → capacity → schedule → cash'), L('Meeting mingguan, timeline zoom, produk 3D, paket audit ISO 1 klik', 'Weekly meeting, zoomable timeline, 3D products, one-click ISO pack'), L('Tiga alat gratis untuk Design Engineer, HRD, dan Marketing', 'Three free tools for Design Engineers, HR and Marketing')] },
      { k: 'erp', name: L('LABORU ERP: Workshop Naik Kelas', 'LABORU ERP: Workshop Level-Up'), img: 'assets/img/g/erp-order.webp', demo: 'demos/laboru-erp/index.html', priceTxt: L('Lihat harga', 'See prices'), href: 'harga/#erp',
        text: L('Pengelolaan bengkel dan manufaktur kecil–menengah dari order masuk sampai serah terima. Pilih barang dari katalog, bahan dan langkah kerja langsung terurai, estimasi jadwal memperhitungkan proyek yang sedang jalan, lalu setiap tahap butuh foto dan checksheet. WhatsApp jadi jalur perintah dan laporan.', 'Workshop and small-manufacturer management from incoming order to hand-over. Pick from the catalogue, materials and work steps break down instantly, schedules account for running projects, and every stage needs a photo and checklist. WhatsApp carries the instructions and reports.'),
        bullets: [L('Katalog → bahan → langkah kerja & waktu, HPP dan harga saran otomatis', 'Catalogue → materials → work steps and time, automatic cost and suggested price'), L('Enam strategi jadwal (paralel, lembur terukur, sisip, subkon, express) dengan toleransi PERT untuk negosiasi', 'Six schedule strategies (parallel, measured overtime, priority, subcontract, express) with PERT tolerance for negotiation'), L('PO otomatis dari stok minimum, QC incoming–akhir, surat jalan, BAST, dokumen ISO 9001', 'Automatic POs from minimum stock, incoming-to-final QC, delivery notes, hand-over, ISO 9001 documents'), L('Tim & keahlian, penyusutan alat real time, umur pakai konsumabel dari laporan mandor', 'Team and skills, real-time tool depreciation, consumable life from foreman reports')] },
      { k: 'r07', name: L('Persiapan Audit ISO 9001 / 45001', 'ISO 9001 / 45001 Audit Preparation'), img: 'assets/img/g/iso-overview.webp', demo: 'demos/iso-ready/index.html',
        text: L('Checklist klausul 4–10 untuk dua standar, register dokumen, temuan audit internal dengan CAPA, dan hitung mundur ke audit. Termasuk dalam Company Preparation System.', 'Clause 4–10 checklists for both standards, a document register, internal audit findings with CAPA, and a countdown to the audit. Part of the Company Preparation System.'),
        bullets: [L('Kesiapan per klausul dan per standar', 'Readiness per clause and per standard'), L('Daftar dokumen wajib dan statusnya', 'Required documents and their status'), L('Temuan mayor, minor, OFI sampai ditutup', 'Major, minor and OFI findings through to closure')] },
      { k: 'r08', name: L('Optimasi Perusahaan', 'Company Optimisation'), img: 'assets/img/g/op-overview.webp', demo: 'demos/optimasi/index.html',
        text: L('Audit 5S per area, register kaizen (process reduction, cost reduction, hemat energi), kalkulator biaya per unit, serta energi dan emisi CO₂. Termasuk dalam Company Improvement System.', 'Area 5S audits, a kaizen register (process reduction, cost reduction, energy saving), a unit-cost calculator, plus energy and CO₂. Part of the Company Improvement System.'),
        bullets: [L('Skor 5S yang bisa dinilai ulang kapan saja', '5S scores you can re-rate any time'), L('Sebelum dan sesudah untuk tiap perbaikan', 'Before and after for every improvement'), L('Biaya per unit dengan asumsi tertulis', 'Unit cost with written assumptions')] }
    ],
    pipeline: [
      { name: 'Change Board Starter', text: L('Template papan perubahan engineering untuk pabrik kecil dan menengah.', 'An engineering-change board template for small and mid-size plants.') },
      { name: 'OEE Dashboard Starter', text: L('Template Excel/Sheets untuk OEE, stop time, dan pareto alarm.', 'An Excel/Sheets template for OEE, stop time and alarm Pareto.') },
      { name: 'MBOM Rule Kit', text: L('Generator MBOM dengan aturan yang bisa disesuaikan sendiri.', 'An MBOM generator with rules you can edit yourself.') }
    ],

    /* ---------------- jasa ---------------- */
    services: [
      { id: 'monitor', demo: 'demos/robot-welding/index.html', tier: 'premium', home: true, name: L('Smart Monitoring Mesin & Produksi', 'Smart Machine & Production Monitoring'), idr: 12000000, usd: 900, time: L('3–6 minggu', '3–6 weeks'),
        who: L('Pabrik dan supplier yang ingin melihat kondisi mesin tanpa keliling lantai produksi', 'Plants and suppliers that want machine status without walking the floor'),
        problem: L('Mesin berhenti baru ketahuan saat target sudah lewat, dan rapat pagi masih berdebat soal angka.', 'Stops are noticed only after the target is missed, and the morning meeting still argues about numbers.'),
        get: [L('Pengambilan data dari input operator, PLC/robot, atau sensor sederhana', 'Data capture from operator input, PLC/robot, or simple sensors'), L('Dashboard OEE, stop time, alarm, dan energi per unit', 'A dashboard for OEE, stop time, alarms and energy per unit'), L('Notifikasi WhatsApp saat mesin berhenti terlalu lama', 'WhatsApp alerts when a machine stops too long'), L('Definisi metrik tertulis dan pelatihan tim', 'Written metric definitions and team training')],
        limits: L('Harga untuk satu lini sampai 10 mesin. Perangkat sensor/gateway dibeli terpisah sesuai kondisi mesin.', 'Priced for one line up to 10 machines. Sensors/gateways are bought separately to suit the machines.') },
      { id: 'reverse', tier: 'entry', home: true, name: L('Reverse Engineering Part & Jig', 'Part & Jig Reverse Engineering'), idr: 1500000, usd: 110, per: L('per part sederhana', 'per simple part'), time: L('3–7 hari kerja', '3–7 working days'),
        who: L('Workshop, supplier, dan bagian maintenance yang punya part atau jig tanpa gambar', 'Workshops, suppliers and maintenance teams with parts or jigs that have no drawing'),
        problem: L('Part lama rusak atau mau dibuat ulang, tapi gambarnya tidak ada dan ukurannya hanya di kepala orang.', 'An old part broke or must be remade, but there is no drawing and the sizes live in someone’s head.'),
        get: [L('Pengukuran ulang (alat ukur presisi atau hasil scan Anda)', 'Re-measurement (precision gauges or your scan)'), L('Model 3D dan gambar kerja 2D berdimensi dan bertoleransi', 'A 3D model and a dimensioned, toleranced 2D drawing'), L('Rekomendasi material dan proses (las, CNC, potong)', 'Material and process recommendations (welding, CNC, cutting)'), L('Estimasi biaya buat ulang', 'A remake cost estimate')],
        limits: L('Part kompleks (cetakan, permukaan bebas) dihitung setelah dilihat. Scan 3D pihak ketiga tidak termasuk.', 'Complex parts (moulds, free-form surfaces) are quoted after inspection. Third-party 3D scanning is not included.') },
      { id: 'ws', priceNote: L('Atau beli putus Rp50.000.000 dengan maintenance opsional.', 'Or a one-off purchase of Rp50,000,000 with optional maintenance.'), demo: 'demos/work-system/index.html', tier: 'premium', name: L('LABORU Work System: Pabrik Terhubung', 'LABORU Work System: Connected Plant'), idr: 5000000, usd: 330, per: L('per bulan', 'a month'), time: L('Uji coba gratis 3 bulan', '3-month free trial'),
        who: L('Pabrik make-to-order dengan 20–60 karyawan: fabrikasi, permesinan, peralatan', 'Make-to-order plants with 20–60 people: fabrication, machining, equipment'),
        problem: L('Order, absensi, gudang, keuangan, dan dokumen ISO jalan sendiri-sendiri. Akibatnya sulit tahu order mana yang akan telat dan kapan uang masuk.', 'Orders, attendance, warehouse, finance and ISO documents each run on their own, so it is hard to know which orders will be late and when cash arrives.'),
        get: [L('Aplikasi lengkap untuk semua bagian, dipasang di server lokal (misalnya NAS)', 'The full app for every department, installed on a local server (a NAS, for example)'), L('Estimasi & nego by data, meeting mingguan, paket audit ISO 9001 dan 45001', 'Data-driven estimates and negotiation, weekly meeting, ISO 9001 and 45001 pack'), L('Agen WhatsApp untuk orang produksi', 'A WhatsApp agent for the shop floor')],
        limits: L('Biaya WhatsApp API dari Meta dibayar terpisah. Data awal (karyawan, produk, harga) disiapkan bersama tim Anda. Setelah uji coba, semua data tetap bisa diunduh.', 'Meta’s WhatsApp API fees are billed separately. Starting data (staff, products, prices) is prepared with your team. After the trial, all data can still be downloaded.') },
      { id: 'erp', demo: 'demos/laboru-erp/index.html', tier: 'standard', home: true, name: L('LABORU ERP: Workshop Naik Kelas', 'LABORU ERP: Workshop Level-Up'), idr: 9500000, usd: 650, time: L('3–4 minggu', '3–4 weeks'),
        who: L('Pemilik/manajer bengkel, workshop fabrikasi, manufaktur skala kecil–menengah', 'Owners and managers of workshops and small-to-mid manufacturers'),
        problem: L('Order tidak pernah ditolak, tapi sulit memilih mana yang didahulukan, estimasi dan harga tidak terukur, progres harus ditanya terus ke mandor lewat WhatsApp.', 'Every order gets accepted, yet it is hard to prioritise, estimates and prices are not measured, and progress means chasing the foreman on WhatsApp.'),
        get: [L('Katalog, resep bahan, dan langkah kerja bengkel Anda dimasukkan ke LABORU ERP', 'Your catalogue, material recipes and work steps loaded into LABORU ERP'), L('Data pekerja, keahlian, alat, dan stok standar disesuaikan', 'Workers, skills, tools and standard stock set up'), L('Template pesan WhatsApp untuk mandor, pekerja, pemasok, dan pelanggan', 'WhatsApp templates for foreman, workers, suppliers and customers'), L('Alur dokumen ISO 9001 dan dua sesi pelatihan', 'An ISO 9001 document flow and two training sessions')],
        limits: L('Versi saat ini menyimpan data di perangkat (ekspor/impor untuk cadangan). Bot WhatsApp otomatis dan multi-pengguna online dihitung sebagai tahap lanjutan.', 'This version stores data on the device (export/import for backup). An automatic WhatsApp bot and online multi-user setup are quoted as a next phase.') },
      { id: 'review', demo: 'demos/optimasi/index.html#ringkasan', tier: 'entry', home: true, name: L('Bedah Data Produksi', 'Production Data Review'), idr: 1500000, usd: 95, time: L('3–5 hari kerja', '3–5 working days'),
        who: L('Pabrik atau bengkel yang laporannya masih manual', 'Plants and workshops still reporting by hand'),
        problem: L('Anda tahu laporannya makan waktu, tapi belum tahu mulai dari mana.', 'You know reporting eats time, but not where to start.'),
        get: [L('Memo temuan 2–3 halaman dari file yang Anda kirim', 'A 2–3 page findings memo from the files you send'), L('Daftar perbaikan berurut prioritas, plus perkiraan waktu dan biaya', 'A prioritised fix list with time and cost estimates'), L('Satu sesi tanya jawab 45 menit', 'One 45-minute Q&A call')],
        limits: L('Belum termasuk membuat alatnya. Biayanya dipotong jika Anda lanjut ke proyek.', 'Building the tool is not included. The fee is credited if you continue to a project.') },
      { id: 'umkm', demo: 'demos/optimasi/index.html#5s', tier: 'entry', home: true, name: L('Rapikan Bengkel: 5S & Visual Kerja', 'Workshop Tidy-up: 5S & Visual Work'), idr: 2500000, usd: 160, time: L('1–2 minggu', '1–2 weeks'),
        who: L('UMKM, bengkel pengelasan dan fabrikasi, workshop kecil', 'Small businesses, welding and fabrication shops'),
        problem: L('Alat sering dicari, urutan kerja hanya ada di kepala satu orang, dan pelanggan menunggu tanpa kabar.', 'Tools go missing, the work sequence lives in one person’s head, and customers wait without updates.'),
        get: [L('Cek 5S dari foto/video, plus satu kunjungan akhir pekan (Jabodetabek)', 'A 5S check from photos/video, plus one weekend visit (Greater Jakarta)'), L('Usulan tata letak dan label visual siap cetak', 'A layout proposal and print-ready visual labels'), L('Checksheet harian dan SOP satu halaman per pekerjaan', 'Daily checksheets and one-page SOPs per job'), L('Papan status order sederhana di Google Sheets', 'A simple order-status board in Google Sheets')],
        limits: L('Kunjungan di luar Jabodetabek dihitung terpisah. Barang dan rak tidak termasuk.', 'Visits outside Greater Jakarta are quoted separately. Shelving and materials are not included.') },
      { id: 'dashboard', demo: 'demos/robot-welding/index.html', tier: 'standard', home: true, name: L('Dashboard Produksi / OEE', 'Production / OEE Dashboard'), idr: 6000000, usd: 450, time: L('2–3 minggu', '2–3 weeks'), ex: 'robot-welding',
        who: L('Tim produksi, maintenance, Engineering', 'Production, maintenance and Engineering teams'),
        problem: L('Angka harian ada, tapi tidak pernah menjadi gambar yang dibaca di rapat pagi.', 'The daily numbers exist, but never become a picture the morning meeting reads.'),
        get: [L('Lembar input yang mengikuti cara tim mencatat sekarang', 'An input sheet that follows how the team records today'), L('Dashboard OEE, stop time, dan peringkat penyebab', 'A dashboard for OEE, stop time and ranked causes'), L('Definisi metrik tertulis yang disepakati', 'Written, agreed metric definitions'), L('Panduan penggunaan dan 30 hari perbaikan', 'A user guide and 30 days of fixes')],
        limits: L('Untuk satu lini atau maksimal 15 mesin. Pengambilan data otomatis dari mesin dihitung terpisah.', 'For one line or up to 15 machines. Automatic data capture from machines is quoted separately.') },
      { id: 'automation', demo: 'demos/optimasi/index.html#kaizen', tier: 'standard', home: true, name: L('Otomasi Excel / Google Sheets', 'Excel / Google Sheets Automation'), idr: 3500000, usd: 250, time: L('1–2 minggu per alur', '1–2 weeks per workflow'),
        who: L('Admin produksi, PPIC, engineering', 'Production admin, PPIC, engineering'),
        problem: L('Pekerjaan salin-tempel yang sama diulang tiap hari atau tiap minggu.', 'The same copy-and-paste job is repeated every day or every week.'),
        get: [L('Satu alur kerja yang jalan dengan satu klik atau terjadwal', 'One workflow that runs on a click or on a schedule'), L('Pengecekan kesalahan input', 'Input error checks'), L('Catatan cara kerja supaya tim Anda bisa merawatnya', 'Working notes so your team can maintain it')],
        limits: L('Satu alur per paket. Akses ke sistem lain mengikuti izin yang Anda punya.', 'One workflow per package. Access to other systems depends on the permissions you hold.') },
      { id: 'iso', demo: 'demos/iso-ready/index.html', tier: 'standard', name: L('Persiapan Audit ISO 9001 / 45001', 'ISO 9001 / 45001 Audit Preparation'), idr: 5000000, usd: 380, time: L('3–4 minggu', '3–4 weeks'),
        who: L('Pabrik kecil-menengah yang mau sertifikasi atau perpanjangan', 'Small and mid-size plants certifying or renewing'),
        problem: L('Audit tinggal beberapa minggu, dokumennya masih tersebar di banyak folder.', 'The audit is weeks away and the documents are scattered across folders.'),
        get: [L('Cek celah terhadap klausul standar', 'A gap check against the standard’s clauses'), L('Daftar dokumen yang kurang, plus templatnya', 'A list of missing documents, with templates'), L('Simulasi audit internal dan daftar temuan', 'A mock internal audit and a findings list')],
        limits: L('Saya bukan lembaga sertifikasi. Keputusan lulus tetap di auditor.', 'I am not a certification body. The pass decision stays with the auditor.') },
      { id: 'change', demo: 'demos/bom-engineering/index.html', tier: 'standard', name: L('Papan Perubahan Engineering', 'Engineering Change Board'), idr: 7500000, usd: 600, time: L('2–3 minggu', '2–3 weeks'), ex: 'bom-engineering',
        who: L('Engineering, PPIC, procurement', 'Engineering, PPIC, procurement'),
        problem: L('Tidak jelas perubahan drawing sedang ditunggu siapa.', 'Nobody can tell who a drawing change is waiting on.'),
        get: [L('Papan kasus yang membaca sheet rapat Anda', 'A case board that reads your meeting sheet'), L('Waktu standar per departemen dan tanda terlambat', 'Standard times per department and late flags'), L('Mode rapat dan rekap otomatis', 'Meeting mode and an automatic recap')],
        limits: L('Tanpa integrasi ERP. Email tetap dikirim oleh orang.', 'No ERP integration. Emails are still sent by a person.') },
      { id: 'costing', demo: 'demos/optimasi/index.html#biaya', tier: 'standard', name: L('Model Estimasi Biaya & Waktu Proses', 'Cost & Process-Time Model'), idr: 6000000, usd: 450, time: L('2–3 minggu', '2–3 weeks'),
        who: L('Bengkel fabrikasi, tim estimasi', 'Fabrication shops, estimating teams'),
        problem: L('Penawaran dihitung berdasarkan perkiraan, dan selisih dengan biaya aktual baru terlihat di akhir.', 'Quotes are built on guesses, and the gap to actual cost only shows at the end.'),
        get: [L('Kalkulator biaya pengelasan, fabrikasi, painting, atau assembly', 'A cost calculator for welding, fabrication, painting or assembly'), L('Asumsi yang tertulis dan bisa diubah', 'Written assumptions you can change'), L('Perbandingan estimasi dengan aktual', 'An estimate-versus-actual comparison')],
        limits: L('Tarif dan data waktu dari Anda. Saya tidak memakai data dari tempat lain.', 'Rates and time data come from you. I do not use data from anywhere else.') },
      { id: 'bom', demo: 'demos/bom-engineering/index.html', tier: 'premium', name: L('Struktur Bill of Material & Generator MBOM', 'BOM Structuring & MBOM Generator'), idr: 12000000, usd: 900, time: L('3–5 minggu', '3–5 weeks'), ex: 'bom-engineering',
        who: L('Production engineering, PPIC', 'Production engineering, PPIC'),
        problem: L('Konversi EBOM ke MBOM bergantung pada satu-dua orang.', 'EBOM-to-MBOM conversion depends on one or two people.'),
        get: [L('Aturan make/buy/phantom Anda, ditulis dan diurutkan', 'Your make/buy/phantom rules, written down and ordered'), L('Generator yang membaca dan menulis format Excel Anda', 'A generator that reads and writes your Excel layout'), L('Daftar tinjau untuk baris yang bertentangan', 'A review list for conflicting lines')],
        limits: L('Satu keluarga produk per paket. Aturan disusun bersama orang yang paham proses Anda.', 'One product family per package. Rules are written with the people who know your process.') },
      { id: 'robot', demo: 'demos/robot-welding/index.html', tier: 'premium', name: L('Analitik Robot Pengelasan atau Mesin', 'Welding Robot or Machine Analytics'), idr: 18000000, usd: 1400, time: L('4–8 minggu', '4–8 weeks'), ex: 'robot-welding',
        who: L('Maintenance, production engineering', 'Maintenance, production engineering'),
        problem: L('Waktu berhenti tinggi, tapi penyebab terbesarnya belum pernah diurutkan.', 'Stop time is high, but the biggest causes have never been ranked.'),
        get: [L('Analisis stop time dan alarm dari log yang ada', 'Stop-time and alarm analysis from your existing logs'), L('Dashboard dan register countermeasure', 'A dashboard and a countermeasure register'), L('Prototipe prakiraan umur consumable, jika datanya cukup', 'A consumable-life forecasting prototype, if the data allows')],
        limits: L('Bergantung pada log yang tersedia. Prakiraan masih prototipe, bukan jaminan.', 'Depends on the logs available. The forecast is a prototype, not a guarantee.') },
      { id: 'retainer', demo: 'demos/optimasi/index.html', tier: 'premium', name: L('Pendampingan Bulanan', 'Monthly Support'), idr: 4000000, usd: 300, per: L('per bulan', 'a month'), time: L('Minimal 3 bulan', '3-month minimum'),
        who: L('Klien yang sudah menjalankan satu proyek', 'Clients who have completed one project'),
        problem: L('Alatnya sudah jalan, tapi permintaan terus bertambah.', 'The tool is running, but the requests keep coming.'),
        get: [L('Jatah jam untuk perbaikan dan fitur baru', 'A monthly block of hours for fixes and additions'), L('Ringkasan tertulis tiap akhir bulan', 'A written summary at each month end')],
        limits: L('Jam yang tidak terpakai tidak dibawa ke bulan berikutnya.', 'Unused hours do not roll over.') }
    ],
    tiers: { entry: L('Awal', 'Entry'), standard: L('Standar', 'Standard'), premium: L('Premium', 'Premium') },

    /* ---------------- katalog jasa (Done-For-You) ----------------
       Saya yang mengerjakan, mengajari langsung, atau mendampingi sampai selesai. Tidak ada template untuk dikerjakan sendiri.
       Harga dalam ribu rupiah, urutan: Simple, Standard, Professional, Advanced. null = tidak tersedia.
       plus: true = harga Advanced adalah "mulai dari". last: 'custom' | 'monthly' menggantikan angka Advanced.
       rel: id proyek perusahaan (daftar services) untuk lingkup yang lebih besar. Tambah jasa = tambah satu baris di items. */
    catalog: {
      levels: [
        { k: 'free', n: L('Gratis · Perkenalan', 'Free · Intro'), p: 'Rp0', d: L('Konsultasi 10 menit (perorangan) atau 20 menit (perusahaan), demo, dan rekomendasi awal.', 'A 10-minute consult (individuals) or 20 minutes (companies), a demo of past work and a first recommendation.') },
        { k: 'simple', n: 'Simple', p: L('Rp25–100 rb', 'Rp25–100k'), d: L('Perbaikan kecil, dokumen singkat, atau sesi singkat.', 'Small fixes, a short document or a short session.') },
        { k: 'standard', n: 'Standard', p: L('Rp100–300 rb', 'Rp100–300k'), d: L('Saya kerjakan sampai selesai, hasil siap dipakai.', 'I finish the job; the result is ready to use.') },
        { k: 'pro', n: 'Professional', p: L('Rp300–750 rb', 'Rp300–750k'), d: L('Lebih lengkap: desain, personalisasi, dan pendampingan.', 'More complete: design, personalisation and support.') },
        { k: 'adv', n: 'Advanced', p: L('Rp750 rb–5 jt+', 'Rp750k–5m+'), d: L('Dibuat khusus, diimplementasikan, dan dilatihkan.', 'Custom-built, implemented and trained.') },
        { k: 'ent', n: 'Enterprise', p: L('Sesuai penawaran', 'By quotation'), d: L('Proyek perusahaan, lintas departemen, dan kontrak maintenance.', 'Company projects, cross-department work and maintenance contracts.'), to: 'k-pabrik' }
      ],
      /* isi tiap paket. Kategori kelas memakai 'teach', lainnya 'work'. */
      pkg: {
        work: [
          ['Bantuan singkat atau perbaikan sederhana', 'Hasil dalam bentuk file', '1 kali revisi kecil'],
          ['Saya kerjakan sampai selesai, siap dipakai', 'Penjelasan singkat cara memakai hasilnya', '2 kali revisi'],
          ['Desain dan isi disesuaikan dengan kebutuhan Anda', 'Konsultasi kebutuhan sebelum mulai', 'Pendampingan saat mulai dipakai', 'Revisi sesuai kesepakatan'],
          ['Dibuat khusus dari nol', 'Konsultasi mendalam dan implementasi', 'Training langsung untuk pengguna', 'Pendampingan setelah serah terima']
        ],
        teach: [
          ['Sesi 30–45 menit, satu topik', 'Belajar langsung dari kasus Anda'],
          ['Sesi 60–90 menit', 'Praktik dengan file atau tugas Anda sendiri', 'Catatan ringkas setelah sesi'],
          ['Sesi 2 jam dengan target yang disepakati', 'Latihan terarah dan umpan balik', 'Tanya jawab lewat chat 7 hari'],
          ['Paket beberapa sesi', 'Materi disusun sesuai target Anda', 'Pendampingan sampai bisa mandiri']
        ]
      },
      cats: [
        { k: 'pabrik', n: L('Proyek perusahaan & pabrik', 'Company & plant projects'), d: L('Sistem monitoring, ERP, otomasi, dan audit untuk pabrik, workshop, dan UMKM.', 'Monitoring systems, ERP, automation and audits for plants, workshops and small businesses.'), svc: true },
        { k: 'engineering', n: L('Engineering & manufaktur', 'Engineering & manufacturing'), d: L('Gambar teknik, BOM, SOP, dan analisis produksi per pekerjaan.', 'Technical drawings, BOMs, SOPs and production analysis, per job.') },
        { k: 'office', n: L('Office, data & produktivitas', 'Office, data & productivity'), d: L('Excel, Google Sheets, laporan otomatis, dan presentasi.', 'Excel, Google Sheets, automated reports and presentations.') },
        { k: 'otomasi', n: L('AI & otomasi bisnis', 'AI & business automation'), d: L('Chatbot, otomasi WhatsApp dan email, CRM, dan alat internal.', 'Chatbots, WhatsApp and email automation, CRM and internal tools.') },
        { k: 'website', n: L('Website & digital', 'Websites & digital'), d: L('Portofolio, landing page, company profile, dan web aplikasi.', 'Portfolios, landing pages, company profiles and web apps.') },
        { k: 'karier', n: L('Karier & personal branding', 'Career & personal branding'), d: L('CV, LinkedIn, portofolio, dan persiapan interview.', 'CVs, LinkedIn, portfolios and interview prep.') },
        { k: 'akademik', n: L('Akademik & kreatif', 'Academic & creative'), d: L('Visualisasi riset, poster, infografis, dan format dokumen.', 'Research visuals, posters, infographics and document formatting.'),
          note: 'Khusus dukungan teknis: editing, format, dan visualisasi. Saya tidak menulis tugas, skripsi, atau artikel ilmiah atas nama Anda.' },
        { k: 'kelas', n: L('Kelas privat', 'Private lessons'), d: L('Saya yang mengajar langsung: Excel, AI, AutoCAD, CV, manufaktur.', 'I teach you directly: Excel, AI, AutoCAD, CVs, manufacturing.'), pkg: 'teach',
          note: 'Harga per sesi untuk satu orang. Paket Advanced bisa berisi beberapa sesi. Kelas kelompok dan pelatihan perusahaan dihitung terpisah.' }
      ],
      items: [
        /* engineering */
        { id: 'autocad', c: 'engineering', n: 'Gambar AutoCAD 2D', d: 'Gambar ulang atau rapikan gambar kerja 2D dari sketsa, foto, atau file lama.', u: 'per gambar', p: [50, 150, 300, 750] },
        { id: 'model3d', c: 'engineering', n: 'Model 3D part & assembly', d: 'Model 3D dari gambar 2D, ukuran manual, atau sampel part.', u: 'per part', p: [100, 250, 500, 1000], plus: true, rel: 'reverse' },
        { id: 'techdraw', c: 'engineering', n: 'Gambar teknik lengkap', d: 'Gambar kerja berdimensi, toleransi, dan daftar part siap diproduksi.', u: 'per gambar', p: [50, 150, 350, 750] },
        { id: 'bom-prep', c: 'engineering', n: 'Penyusunan BOM', d: 'Bill of Material rapi dari gambar atau daftar part yang berantakan.', u: 'per produk', p: [100, 250, 500, 1000], plus: true, rel: 'bom' },
        { id: 'mbom', c: 'engineering', n: 'Struktur MBOM', d: 'Ubah EBOM menjadi MBOM sesuai urutan proses dan aturan make/buy Anda.', u: 'per produk', p: [150, 350, 750, 2000], plus: true, rel: 'bom' },
        { id: 'flow', c: 'engineering', n: 'Diagram alir proses', d: 'Alur proses produksi atau administrasi yang mudah dibaca semua orang.', u: 'per alur', p: [100, 250, 500, 1000], plus: true },
        { id: 'sop', c: 'engineering', n: 'Penyusunan SOP', d: 'SOP dan instruksi kerja bergambar, satu halaman per pekerjaan.', u: 'per SOP', p: [100, 250, 500, 1000], plus: true, rel: 'umkm' },
        { id: 'oee', c: 'engineering', n: 'Dashboard OEE', d: 'Dashboard OEE, stop time, dan penyebab berhenti dari data yang sudah Anda catat.', u: 'per dashboard', p: [250, 500, 1000, 3000], plus: true, rel: 'dashboard' },
        { id: 'downtime', c: 'engineering', n: 'Analisis downtime', d: 'Urutkan penyebab mesin berhenti dan usulan tindakannya.', u: 'per mesin/lini', p: [150, 350, 750, 2000], plus: true, rel: 'robot' },
        { id: 'costdown', c: 'engineering', n: 'Analisis pengurangan biaya', d: 'Cari pemborosan di proses dan hitung perkiraan penghematannya.', u: 'per proses', p: [250, 500, 1000], last: 'custom', rel: 'costing' },
        /* office */
        { id: 'formula', c: 'office', n: 'Rumus Excel', d: 'Rumus yang salah, lambat, atau belum ada, saya buatkan dan jelaskan.', u: 'per kasus', p: [25, 75, 150, 300] },
        { id: 'excel-auto', c: 'office', n: 'Otomasi Excel', d: 'Pekerjaan salin-tempel berulang jadi satu klik.', u: 'per alur', p: [75, 200, 400, 750], rel: 'automation' },
        { id: 'excel-dash', c: 'office', n: 'Dashboard Excel', d: 'Ringkasan visual dari data Excel Anda, siap dipakai rapat.', u: 'per dashboard', p: [100, 250, 500, 1000], plus: true },
        { id: 'cleaning', c: 'office', n: 'Perapian data', d: 'Data dobel, format campur, dan kolom berantakan dirapikan.', u: 'per file', p: [50, 150, 300, 500] },
        { id: 'ppt', c: 'office', n: 'Presentasi PowerPoint', d: 'Slide rapi dan mudah dibaca untuk kerja, kampus, atau pitching.', u: 'per presentasi', p: [50, 150, 300, 750] },
        { id: 'word', c: 'office', n: 'Format dokumen Word', d: 'Daftar isi, penomoran, heading, dan tata letak dirapikan.', u: 'per dokumen', p: [35, 100, 200, 400] },
        { id: 'report', c: 'office', n: 'Laporan otomatis', d: 'Laporan harian atau mingguan yang tersusun sendiri dari data mentah.', u: 'per laporan', p: [100, 300, 750, 1500], plus: true, rel: 'automation' },
        { id: 'gsheets', c: 'office', n: 'Sistem Google Sheets', d: 'Form, database, dan rekap di Google Sheets untuk tim kecil.', u: 'per sistem', p: [100, 250, 500, 1000], plus: true },
        /* AI & otomasi */
        { id: 'chatbot', c: 'otomasi', n: 'Chatbot AI', d: 'Chatbot yang menjawab pertanyaan pelanggan dari informasi usaha Anda.', u: 'per bot', p: [150, 350, 750, 2000], plus: true },
        { id: 'wa-auto', c: 'otomasi', n: 'Otomasi WhatsApp', d: 'Balasan otomatis, label pelanggan, dan pengingat pesanan.', u: 'per alur', p: [150, 350, 750, 2000], plus: true,
          note: 'Memakai fitur resmi WhatsApp Business atau API resmi. Biaya API dari Meta dibayar terpisah. Tidak untuk kirim pesan massal ke nomor yang tidak memberi izin.' },
        { id: 'email-auto', c: 'otomasi', n: 'Otomasi email', d: 'Email konfirmasi, tindak lanjut, dan laporan terkirim sendiri.', u: 'per alur', p: [100, 250, 500, 1500], plus: true },
        { id: 'crm', c: 'otomasi', n: 'CRM sederhana', d: 'Daftar pelanggan, status penawaran, dan jadwal tindak lanjut di satu tempat.', u: 'per sistem', p: [250, 500, 1000, 3000], plus: true },
        { id: 'workflow', c: 'otomasi', n: 'Otomasi alur kerja', d: 'Hubungkan form, sheet, email, dan notifikasi supaya tidak diketik ulang.', u: 'per alur', p: [150, 350, 750, 2000], plus: true },
        { id: 'ai-report', c: 'otomasi', n: 'Laporan dengan AI', d: 'Ringkasan laporan dari data mentah dengan bantuan AI, dicek manusia.', u: 'per laporan', p: [150, 350, 750, 2000], plus: true },
        { id: 'tools', c: 'otomasi', n: 'Aplikasi internal', d: 'Aplikasi kecil untuk kebutuhan khusus tim Anda.', u: 'per aplikasi', p: [250, 750, 1500, 5000], plus: true, rel: 'erp' },
        /* website */
        { id: 'web-porto', c: 'website', n: 'Website portofolio', d: 'Website pribadi untuk menunjukkan pengalaman dan hasil kerja.', u: 'per website', p: [150, 300, 500, 1000], plus: true, hot: true },
        { id: 'landing', c: 'website', n: 'Landing page', d: 'Satu halaman untuk satu produk atau promo, dengan tombol WhatsApp.', u: 'per halaman', p: [250, 500, 1000, 2000], plus: true },
        { id: 'compro', c: 'website', n: 'Company profile', d: 'Website profil perusahaan: layanan, portofolio, dan kontak.', u: 'per website', p: [500, 1000, 2000, 5000], plus: true },
        { id: 'web-umkm', c: 'website', n: 'Website UMKM', d: 'Website usaha kecil dengan katalog produk dan pemesanan lewat WhatsApp.', u: 'per website', p: [350, 750, 1500, 3000], plus: true },
        { id: 'web-org', c: 'website', n: 'Website organisasi', d: 'Website komunitas, himpunan, atau acara.', u: 'per website', p: [250, 500, 1000, 2000], plus: true },
        { id: 'web-catalog', c: 'website', n: 'Website katalog', d: 'Katalog produk dengan filter dan halaman detail.', u: 'per website', p: [500, 1000, 2000, 4000], plus: true },
        { id: 'webapp', c: 'website', n: 'Web aplikasi', d: 'Aplikasi berbasis web untuk proses bisnis tertentu.', u: 'per aplikasi', p: [null, 1000, 3000, 5000], plus: true },
        { id: 'web-care', c: 'website', n: 'Perawatan website', d: 'Update isi, perbaikan, dan cek rutin website yang sudah jalan.', u: 'per bulan', p: [50, 150, 300], last: 'monthly' },
        /* karier */
        { id: 'cv', c: 'karier', n: 'Pembuatan CV', d: 'CV baru yang rapi dan sesuai lowongan yang dituju.', u: 'per CV', p: [50, 100, 200, 350], hot: true },
        { id: 'cv-redesign', c: 'karier', n: 'Desain ulang CV', d: 'CV lama dirapikan tampilan dan kalimatnya.', u: 'per CV', p: [35, 75, 150, 250] },
        { id: 'linkedin', c: 'karier', n: 'Optimasi LinkedIn', d: 'Headline, ringkasan, dan pengalaman ditulis ulang supaya mudah ditemukan.', u: 'per profil', p: [50, 125, 250, 400] },
        { id: 'porto-pdf', c: 'karier', n: 'Portofolio PDF', d: 'Portofolio hasil kerja dalam satu file PDF yang mudah dikirim.', u: 'per portofolio', p: [75, 150, 250, 400] },
        { id: 'cover', c: 'karier', n: 'Surat lamaran', d: 'Surat lamaran dan isi email lamaran untuk satu lowongan.', u: 'per surat', p: [35, 75, 125, 200] },
        { id: 'branding', c: 'karier', n: 'Personal branding', d: 'Arah profil, foto, bio, dan contoh postingan untuk LinkedIn atau Instagram.', u: 'per paket', p: [null, 200, 400, 750] },
        { id: 'interview', c: 'karier', n: 'Persiapan interview', d: 'Latihan tanya jawab sesuai posisi, dengan catatan perbaikan.', u: 'per paket', p: [50, 150, 300, 500] },
        /* akademik & kreatif */
        { id: 'research-viz', c: 'akademik', n: 'Visualisasi riset', d: 'Grafik dan diagram dari data penelitian Anda, rapi untuk laporan atau sidang.', u: 'per paket', p: [100, 250, 500, 1000], plus: true },
        { id: 'poster', c: 'akademik', n: 'Poster riset', d: 'Poster ilmiah atau poster lomba dari materi yang sudah Anda tulis.', u: 'per poster', p: [100, 250, 500, 750] },
        { id: 'journal', c: 'akademik', n: 'Ringkasan jurnal', d: 'Ringkasan isi jurnal untuk membantu Anda memahami dan mencari referensi.', u: 'per jurnal', p: [50, 125, 250, 500] },
        { id: 'infographic', c: 'akademik', n: 'Infografis', d: 'Informasi padat dibuat jadi satu gambar yang mudah dibaca.', u: 'per infografis', p: [75, 200, 400, 750] },
        { id: 'proposal-fmt', c: 'akademik', n: 'Format proposal', d: 'Proposal kegiatan atau penelitian dirapikan sesuai pedoman.', u: 'per dokumen', p: [50, 150, 300, 500] },
        { id: 'acad-porto', c: 'akademik', n: 'Portofolio akademik', d: 'Kumpulan karya, prestasi, dan riset untuk beasiswa atau S2.', u: 'per portofolio', p: [100, 250, 500, 1000], plus: true },
        { id: 'biz-proposal', c: 'akademik', n: 'Proposal bisnis', d: 'Proposal penawaran atau kerja sama yang rapi dan meyakinkan.', u: 'per proposal', p: [150, 350, 750, 1500], plus: true },
        /* kelas privat */
        { id: 'c-excel', c: 'kelas', n: 'Kelas Excel', d: 'Dari rumus dasar sampai dashboard, memakai file kerja Anda.', u: 'per sesi', p: [50, 125, 250, 500], hot: true },
        { id: 'c-ai', c: 'kelas', n: 'Kelas AI untuk kerja', d: 'Memakai ChatGPT, Claude, dan Gemini untuk pekerjaan sehari-hari dengan aman.', u: 'per sesi', p: [50, 150, 300, 750] },
        { id: 'c-autocad', c: 'kelas', n: 'Kelas AutoCAD', d: 'Menggambar 2D dari nol sampai gambar kerja.', u: 'per sesi', p: [75, 150, 300, 750] },
        { id: 'c-web', c: 'kelas', n: 'Kelas membuat website', d: 'Membuat dan mengunggah website sendiri sampai online.', u: 'per sesi', p: [75, 200, 400, 1000] },
        { id: 'c-career', c: 'kelas', n: 'Coaching CV, LinkedIn & portofolio', d: 'Menyusun sendiri CV, profil LinkedIn, dan portofolio dengan bimbingan.', u: 'per sesi', p: [50, 150, 300, 500] },
        { id: 'c-mfg', c: 'kelas', n: 'Dasar-dasar manufaktur', d: 'Alur produksi, QC, PPIC, dan istilah pabrik untuk pemula.', u: 'per sesi', p: [75, 200, 400, 1000] },
        { id: 'c-bom', c: 'kelas', n: 'Pelatihan BOM & MBOM', d: 'Membaca dan menyusun BOM serta MBOM.', u: 'per sesi', p: [100, 250, 500, 1500] },
        { id: 'c-oee', c: 'kelas', n: 'Pelatihan OEE & monitoring produksi', d: 'Menghitung OEE dan membaca data produksi untuk rapat.', u: 'per sesi', p: [100, 250, 500, 1500] },
        { id: 'c-data', c: 'kelas', n: 'Kelas analisis data', d: 'Mengolah dan membaca data dengan Excel atau Google Sheets.', u: 'per sesi', p: [75, 200, 400, 1000] },
        { id: 'c-present', c: 'kelas', n: 'Kelas presentasi', d: 'Menyusun slide dan berlatih membawakannya.', u: 'per sesi', p: [50, 150, 300, 750] },
        { id: 'c-research', c: 'kelas', n: 'Kelas alat riset', d: 'Mendeley/Zotero, olah data, dan grafik untuk penelitian.', u: 'per sesi', p: [75, 200, 400, 1000] }
      ]
    },

    /* ---------------- tentang ---------------- */
    story: [
      L('Saya tumbuh di Sidoarjo. Bapak saya welder maintenance di pabrik baja, dan sepulang kerja pun tangannya jarang diam. Gerobak dan mesin arum manisnya dia bikin sendiri, belakangan lapak sprei. Saya sering duduk di sebelahnya, nonton. Mungkin dari situ kebiasaan saya terbentuk: tiap lihat barang, yang pertama terlintas adalah “ini dibuatnya gimana”.',
        'I grew up in Sidoarjo. My dad was a maintenance welder at a steel mill, and even after his shift his hands were rarely still. He built his own cotton-candy cart and machine, and later a bedsheet stall. I used to sit next to him and watch. That is probably where the habit comes from: whenever I see a thing, my first thought is how it was made.'),
      L('Di SMK saya masuk Teknik Pengelasan Kapal. Isinya ternyata bukan cuma ngelas. Kami juga dirotasi ke gambar rancang bangun kapal, konstruksi baja, kelistrikan, interior, sampai permesinan kapal. Ujian kompetensi las saya lulus dengan nilai 95.',
        'At vocational school I took ship welding. It turned out to be more than welding: we rotated through ship design drawing, steel construction, marine electrical, outfitting and marine machinery. I passed the welding competency exam with a score of 95.'),
      L('Saya kuliah di UNESA, tapi kalau jujur, kelas yang paling banyak mengajari saya justru bengkel Garnesa Racing Team. Masuknya sebagai staf chassis, lalu dipercaya jadi General Manager untuk sekitar 50 orang di lima divisi. Caranya sederhana: buku regulasi lomba saya baca sampai habis, tiap divisi saya minta menghitung desainnya sampai simulasi MATLAB, lalu jadwal, anggaran, KPI anggota, dan evaluasi bulanan saya pegang satu per satu. Dari situ saya belajar bahwa mengatur orang juga pekerjaan teknik: butuh data, jadwal, dan evaluasi.',
        'I studied at UNESA, but honestly my best classroom was the Garnesa Racing Team workshop. I joined as chassis staff and was later trusted as General Manager for about 50 people across five divisions. My approach was simple: read the rule book cover to cover, have each division calculate its design down to a MATLAB simulation, then own the schedule, budget, member KPIs and monthly reviews one by one. It taught me that managing people is engineering too: it needs data, a schedule and reviews.'),
      L('Setelah lulus, jalur kerja saya kelihatan acak kalau dibaca di CV: pengawas stockpile batubara, general affair, programmer CNC molding, QC sekaligus MR ISO, lalu production engineer di pabrik alat berat. Tapi kalau disambung, polanya jelas. Saya pernah memegang barang dari bahan mentah, mesin yang membentuknya, inspeksinya, dokumennya, sampai rapat yang memutuskan nasibnya. Itu yang bikin saya gampang nyambung dengan orang lantai produksi maupun orang kantor.',
        'After graduating, my career looks random on a CV: coal stockpile supervisor, general affairs, mould CNC programmer, QC plus ISO management representative, then production engineer at a heavy-equipment plant. Joined up, the pattern is clear. I have handled a product from raw material, through the machine that shapes it, its inspection and its paperwork, to the meeting that decides its fate. That is why I get along with both the shop floor and the office.'),
      L('Sekarang, di luar jam kerja, saya kuliah S2 Teknik Mesin dengan riset predictive maintenance robot las, dan membangun LABORU. Klien uji coba pertamanya pabrik peralatan material handling yang ingin semua bagiannya tersambung, dari order masuk sampai uang diterima. Demonya ada di bawah, dengan identitas dan data yang sudah disamarkan. Pegangan saya masih sama: tidak ada yang tidak bisa dipelajari, tinggal mau atau tidak.',
        'Now, outside working hours, I am doing a master’s in mechanical engineering on welding-robot predictive maintenance, and building LABORU. Its first trial client is a material-handling equipment plant that wanted every department connected, from incoming order to cash received. The demo is below, with the identity and data masked. My rule has not changed: there is nothing you can’t learn; it comes down to whether you want to.')
    ],
    beliefs: [
      L('Pabrik jarang kekurangan data. Yang sering kurang itu bentuknya: datanya ada, tapi tidak bisa langsung dibaca.', 'Plants rarely lack data. What they lack is shape: the data is there, but nobody can read it at a glance.'),
      L('Input boleh sedikit, olahannya yang harus banyak. Orang lapangan tidak punya waktu mengisi form panjang.', 'Keep the input small and the processing big. Shop-floor people have no time for long forms.'),
      L('Rapi dulu, baru cepat. 5S yang benar-benar jalan kelihatan di lantai, bukan di poster dinding.', 'Tidy first, then fast. 5S that really works shows on the floor, not on a wall poster.'),
      L('Mencegah salah lebih murah daripada memeriksa salah. Itu inti poka-yoke, dan berlaku juga untuk form input.', 'Preventing a mistake is cheaper than catching it. That is the heart of poka-yoke, and it applies to input forms too.'),
      L('Kalau dashboard tidak dibuka saat rapat, yang perlu diperbaiki desainnya, bukan orangnya.', 'If a dashboard is not opened in the meeting, fix the design, not the people.'),
      L('Angka tanpa definisi dan periode masih opini.', 'A number without a definition and a period is still an opinion.')
    ],
        /* Riwayat: urut terbaru. o = kunci di daftar org (untuk link situs resmi). */
    timeline: [
      { y: '2024 –', o: 'hcmi', now: true, what: L('Production Engineer', 'Production Engineer'), where: L('Pabrik alat berat, Cikarang', 'Heavy-equipment plant, Cikarang'),
        text: L('Menyusun MBOM proyek dari CBOM dan EBOM, mengestimasi waktu proses dan biaya consumable (pengelasan, machining, painting, assembly), memimpin dua rapat mingguan lintas departemen, dan sejak Juli 2025 mengolah data robot pengelasan menjadi dashboard monitoring.', 'Build project MBOMs from CBOM and EBOM, estimate process time and consumable cost (welding, machining, painting, assembly), run two weekly cross-department meetings, and since July 2025 turn welding robot data into a monitoring dashboard.') },
      { y: '2023 – 2024', o: 'kawamura', what: L('Quality Control & MR ISO', 'Quality Control & ISO Management Rep.'), where: L('Fabrikasi conveyor dan jig, Karawang', 'Conveyor and jig fabrication, Karawang'),
        text: L('Membuat checksheet dan go/no-go gauge, inspeksi incoming, proses, dan assembly. Sebagai management representative, saya menjalankan audit internal sampai mendampingi audit eksternal perpanjangan ISO 9001 dan ISO 45001.', 'Built checksheets and go/no-go gauges; inspected incoming, in-process and final assembly. As management representative I ran internal audits through to the external renewal audit for ISO 9001 and ISO 45001.') },
      { y: '2022', o: 'gen', what: L('CNC Programmer', 'CNC Programmer'), where: L('Molding body motor listrik, Sidoarjo', 'Electric-motorbike body moulds, Sidoarjo'),
        text: L('Membuat program NC dengan Mastercam dan PowerMill untuk core dan cavity molding, setting tool dan titik nol, menjalankan sekaligus merawat mesin CNC.', 'Wrote NC programs in Mastercam and PowerMill for mould cores and cavities, set tools and work zero, ran and maintained the CNC machines.') },
      { y: '2021 – 2022', o: 'drb', what: L('Pengawas Stockpile, lalu General Affair', 'Stockpile Supervisor, then General Affairs'), where: L('Semarang dan Surabaya', 'Semarang and Surabaya'),
        text: L('Mengawasi penerimaan batubara dari tongkang, surat jalan, logbook, dan estimasi stok. Di Surabaya mengurus payroll proyek perumahan dan mengawasi vendor part bending motor listrik.', 'Supervised coal receipts from barges, delivery notes, logbooks and stock estimates. In Surabaya, handled payroll for a housing project and oversaw a vendor making bent-plate parts for electric motorbikes.') },
      { y: '2021', o: 'pal', what: L('Magang Welding Engineer', 'Welding Engineering Intern'), where: L('Galangan kapal BUMN, Surabaya', 'State shipyard, Surabaya'),
        text: L('Dua bulan di proyek refurbishment cone crusher mengikuti WPS: preheating, pengelasan, dan PWHT. Hasilnya saya tulis menjadi makalah seminar nasional.', 'Two months on a cone-crusher refurbishment following the WPS: preheating, welding and PWHT. I wrote it up as a national seminar paper.') },
      { y: '2019 – 2021', o: 'garnesa', what: L('Staf Chassis → General Manager', 'Chassis Staff → General Manager'), where: L('Tim mobil hemat energi UNESA', 'UNESA energy-efficient car team'),
        text: L('Dari merancang chassis aluminium hollow dengan sambungan rivet, sampai memimpin lima divisi (engine, chassis, body, electric, non-teknis). Body pertama fiberglass hand lay-up, yang kedua karbon vacuum infusion.', 'From designing a riveted hollow-aluminium chassis to leading five divisions (engine, chassis, body, electric, non-technical). The first body was hand-laid fibreglass, the second vacuum-infused carbon.') },
      { y: '2018', o: 'ispat', what: L('Praktik Kerja, Maintenance', 'Work Placement, Maintenance'), where: L('Pabrik wire rod, Sidoarjo', 'Wire-rod mill, Sidoarjo'),
        text: L('Tiga bulan di bagian refurbishment: perbaikan roll produksi dengan pengelasan.', 'Three months in refurbishment: repairing production rolls by welding.') },
      { y: '2016', o: 'lintech', what: L('Praktik Kerja, Welder GMAW', 'Work Placement, GMAW Welder'), where: L('Fabrikasi baja, Surabaya', 'Steel fabrication, Surabaya'),
        text: L('Tiga bulan ikut proyek pagar workshop 3×5 m dan cerobong Ø3 m × 10 m: membaca gambar, pengelasan, assembly, sandblasting, painting, sampai packing.', 'Three months on a 3×5 m workshop fence and a Ø3 m × 10 m stack: reading drawings, welding, assembly, sandblasting, painting and packing.') }
    ],
    education: [
      { o: 'unesa', y: '2025 –', h: L('S2 Teknik Mesin', 'MEng, Mechanical Engineering'), sub: L('IPK sementara 3,87 dari 28 SKS · sedang semester 3', 'Interim GPA 3.87/4 over 28 credits · in semester 3'),
        items: [L('Artificial Intelligence, Metode Numerik & Simulasi, Matematika Rekayasa', 'Artificial Intelligence, Numerical Methods & Simulation, Engineering Mathematics'), L('Analisis Kegagalan Mekanika, Material & Proses Manufaktur, Nanomaterial', 'Mechanical Failure Analysis, Materials & Manufacturing Processes, Nanomaterials'), L('Technopreneurship, Teknologi Penanganan Pencemaran Lingkungan', 'Technopreneurship, Pollution Control Technology'), L('Sedang: Produk Komposit, Energi Hidrogen, Fuel Cell', 'Current: Composite Products, Hydrogen Energy, Fuel Cells'), L('Tesis: predictive maintenance robot pengelasan (LSTM, RUL) untuk efisiensi dan dekarbonisasi', 'Thesis: welding robot predictive maintenance (LSTM, RUL) for efficiency and decarbonisation')] },
      { o: 'unesa', y: '2018 –', h: L('S1 Pendidikan Teknik Mesin', 'BEd, Mechanical Engineering Education'), sub: L('Lulus 7 semester · IPK 3,62', 'Finished in 7 semesters · GPA 3.62/4'),
        items: [L('Elemen mesin, mekanika teknik, termodinamika, mekanika fluida', 'Machine elements, engineering mechanics, thermodynamics, fluid mechanics'), L('CNC, teknologi & praktik pengelasan, teknik pembentukan, CAD', 'CNC, welding technology and practice, forming, CAD'), L('K3, pengendalian mutu, statistik, perawatan mesin, alat ukur', 'Occupational safety, quality control, statistics, maintenance, metrology'), L('PLP: mengajar FCAW 1F–3F selama 3 bulan di SMK Semen Gresik', 'Teaching placement: FCAW 1F–3F for 3 months at a vocational school'), L('Skripsi: video pembelajaran YouTube teknik pengelasan FCAW', 'Thesis: YouTube learning videos for FCAW welding')] },
      { o: 'smk', y: '– 2018', h: L('SMK Teknik Pengelasan Kapal', 'Vocational School, Ship Welding'), sub: L('Sertifikat kompetensi nilai 95', 'Competency certificate, score 95'),
        items: [L('Pengelasan OAW, SMAW, FCAW, dan dasar GMAW', 'OAW, SMAW, FCAW and basic GMAW welding'), L('Rotasi: rancang bangun kapal (AutoCAD), konstruksi baja & NDT, kelistrikan, interior, permesinan kapal', 'Rotations: ship design (AutoCAD), steel construction & NDT, electrical, outfitting, marine machinery'), L('Gambar teknik manual dan dasar bahasa Jepang', 'Manual technical drawing and basic Japanese')] }
    ],
    certs: [
      { y: '', h: L('Operasi Robot Welding Panasonic', 'Panasonic Welding Robot Operation'), by: L('Pelatihan di tempat kerja', 'Workplace training') },
      { y: '', h: 'Siemens NX Basic CAD', by: L('Pelatihan di tempat kerja', 'Workplace training') },
      { y: '', h: 'Siemens NX Weld Assistant', by: L('Pelatihan di tempat kerja', 'Workplace training') },
      { y: '', h: L('Activity-Based Costing', 'Activity-Based Costing'), by: L('Pelatihan di tempat kerja', 'Workplace training') },
      { y: '2023', h: L('Basic to Advance P&ID (10 jam)', 'Basic to Advanced P&ID (10 hours)'), by: 'Kelas Engineer · PT Zaada Bana Engineering' },
      { y: '', h: 'TOEFL 517', by: L('Kampung Inggris Pare, 6 bulan', 'Pare English village, 6 months') },
      { y: '', h: L('Pemrograman Python', 'Python Programming'), by: L('Kursus', 'Course') },
      { y: '2018', h: L('Sertifikat Kompetensi Teknik Pengelasan Kapal · nilai 95', 'Ship Welding Competency Certificate · score 95'), by: L('SMKN 3 Buduran × PT Dok dan Perkapalan Surabaya', 'SMKN 3 Buduran × PT Dok dan Perkapalan Surabaya') }
    ],
    orgs: [
      { h: 'Garnesa Racing Team', o: 'garnesa', text: L('General Manager dan Kepala Scrutineering. Panitia scrutineering KMHE 2021: merekrut dan melatih 15 orang untuk inspeksi dimensi, rem, keselamatan, berat, suara, dan grounding.', 'General Manager and Head of Scrutineering. On the KMHE 2021 scrutineering committee I recruited and trained 15 inspectors for dimensions, brakes, safety, weight, noise and grounding.') },
      { h: 'SCEMIC', text: L('Komunitas riset Teknik Mesin: karya tulis ilmiah dan PKM kewirausahaan.', 'Mechanical engineering research community: scientific writing and student enterprise programs.') },
      { h: L('Robot KECE UNESA', 'Robot KECE UNESA'), text: L('Ikut mengembangkan robot pembantu penanganan pasien COVID-19 yang diserahkan ke Pemprov Jawa Timur.', 'Helped develop a COVID-19 patient-care robot handed over to the East Java provincial government.'), url: 'https://unesa.ac.id/unesa-serahkan-bantuan-robot-kece-ke-pemprov-jatim-untuk-tangani-pasien-covid/' },
      { h: L('KKN Penanggulangan Bencana', 'Disaster-response community service'), text: L('Prototipe alat deteksi banjir dan peta rawan banjir di Sidoarjo, plus relawan vaksinasi COVID-19.', 'A flood-detector prototype and a flood-risk map for Sidoarjo, plus COVID-19 vaccination volunteering.') }
    ],

    /* ---------------- kapabilitas ---------------- */
    levels: { daily: L('Dipakai harian', 'Used daily'), project: L('Dipakai di proyek', 'Used in projects'), growing: L('Sedang dikembangkan', 'Developing'), research: L('Riset', 'Research'), field: L('Dasar lapangan', 'Shop-floor foundation') },
    caps: [
      [L('Struktur Bill of Material / MBOM (CBOM → EBOM → MBOM)', 'BOM / MBOM structuring (CBOM → EBOM → MBOM)'), L('Pekerjaan harian, BOM Engineering', 'Daily work, BOM Engineering'), 'daily'],
      [L('Estimasi waktu proses dan biaya consumable', 'Process-time and consumable cost estimation'), L('Pengelasan, machining, painting, assembly', 'Welding, machining, painting, assembly'), 'daily'],
      [L('Memimpin rapat lintas departemen', 'Running cross-department meetings'), L('Dua rapat mingguan, dashboard perubahan komponen', 'Two weekly meetings, change dashboard'), 'daily'],
      [L('Dashboard dan otomasi Excel / Google Sheets', 'Excel / Google Sheets dashboards and automation'), L('Produk LABORU, alat kerja internal', 'LABORU products, internal tools'), 'daily'],
      [L('Analisis robot pengelasan: OEE, stop time, alarm', 'Welding robot analysis: OEE, stop time, alarms'), L('Robot Welding Monitoring, rapat monitoring dua mingguan', 'Robot Welding Monitoring, fortnightly monitoring meeting'), 'project'],
      [L('Sistem mutu: ISO 9001 dan ISO 45001', 'Quality systems: ISO 9001 and ISO 45001'), L('MR untuk audit perpanjangan', 'MR for a renewal audit'), 'project'],
      [L('5S, Kaizen, K3, Poka-Yoke (go/no-go gauge)', '5S, Kaizen, safety, poka-yoke (go/no-go gauges)'), L('QC fabrikasi, pabrik alat berat', 'Fabrication QC, heavy-equipment plant'), 'project'],
      [L('Planning: roadmap, jadwal, anggaran, KPI tim', 'Planning: roadmap, schedule, budget, team KPIs'), L('Garnesa, 50 anggota', 'Garnesa, 50 members'), 'project'],
      [L('CAD: AutoCAD, Inventor, Siemens NX', 'CAD: AutoCAD, Inventor, Siemens NX'), L('SMK, Garnesa, pelatihan NX', 'School, Garnesa, NX training'), 'project'],
      [L('Alat web: HTML, CSS, JavaScript', 'Web tools: HTML, CSS, JavaScript'), L('Tiga demo di situs ini', 'The three demos on this site'), 'project'],
      [L('Python, SQL, PostgreSQL', 'Python, SQL, PostgreSQL'), L('Backend monitoring robot (berjalan)', 'Robot monitoring backend (in progress)'), 'growing'],
      [L('Predictive maintenance: LSTM, RUL', 'Predictive maintenance: LSTM, RUL'), L('Tesis S2', 'Master’s thesis'), 'research'],
      [L('CNC: Mastercam, PowerMill, setting dan operasi', 'CNC: Mastercam, PowerMill, setup and operation'), L('Programmer CNC molding', 'Mould CNC programmer'), 'field'],
      [L('Pengelasan: SMAW, FCAW, GMAW, OAW', 'Welding: SMAW, FCAW, GMAW, OAW'), L('SMK, tiga kali magang', 'School, three placements'), 'field'],
      [L('Komposit: fiberglass hand lay-up, karbon vacuum infusion', 'Composites: hand-laid fibreglass, vacuum-infused carbon'), L('Body mobil Garnesa', 'Garnesa car bodies'), 'field']
    ],
    path: [
      { h: L('Kerja lapangan', 'Field work'), items: [L('Pengelasan, CNC, inspeksi', 'Welding, CNC, inspection')] },
      { h: L('Engineering', 'Engineering'), items: [L('Bill of Material, costing, waktu proses', 'BOM, costing, process time')] },
      { h: L('Sistem kerja', 'Work systems'), items: [L('5S, Kaizen, ISO, K3', '5S, Kaizen, ISO, safety')] },
      { h: L('Visualisasi', 'Visualisation'), items: [L('Dashboard yang dibaca di rapat', 'Dashboards read in meetings')] },
      { h: L('Otomasi', 'Automation'), items: [L('Excel, Python, draf email', 'Excel, Python, email drafts')] },
      { h: L('Data & ML', 'Data & ML'), items: [L('PostgreSQL, prakiraan umur', 'PostgreSQL, life forecasting')] },
      { h: L('Produk & jasa', 'Products & services'), items: [L('LABORU, proyek pabrik dan UMKM', 'LABORU, plant and small-business projects')] }
    ],
    method: [
      { h: L('Ikuti alurnya dulu', 'Follow the flow first'), text: L('Sebelum bikin apa-apa, saya ikuti satu barang atau satu dokumen dari awal sampai akhir: lahir di mana, lewat meja siapa, diputuskan di rapat apa. Masalahnya biasanya ketemu di sini, bukan di Excel.', 'Before building anything, I follow one part or one document from start to finish: where it is born, whose desk it crosses, which meeting decides it. The problem usually shows up here, not in Excel.') },
      { h: L('Sepakati arti angkanya', 'Agree what the numbers mean'), text: L('“Telat” dihitung dari deadline customer atau rencana internal? Hal kecil begini yang bikin rapat ribut kalau tidak disepakati dari awal, jadi saya tulis dulu definisinya.', 'Is “late” measured against the customer’s deadline or the internal plan? Small things like this start arguments in meetings, so I write the definitions down first.') },
      { h: L('Tampilkan apa adanya', 'Show it as it is'), text: L('Versi pertama saya buat dari data mentah, termasuk bagian yang tidak enak dilihat. Lebih baik jelek di awal daripada dipoles lalu tidak dipercaya.', 'The first version uses the raw data, including the parts nobody likes to see. Better ugly at the start than polished and not believed.') },
      { h: L('Input sesedikit mungkin', 'As little input as possible'), text: L('Kalau cukup jam masuk dan jam pulang, saya tidak akan minta orang mengisi sepuluh kolom. Sisanya biar sistem yang menghitung. Pencegah salah input juga saya pasang di titik ini.', 'If clock-in and clock-out are enough, I will not ask anyone to fill ten fields. The system works out the rest. Mistake-proofing goes in right here too.') },
      { h: L('Serahkan, lalu temani', 'Hand over, then stay close'), text: L('Ada panduan, 30 hari perbaikan, dan catatan hasil yang bisa dicek ulang orang lain. Biasanya setelah itu muncul permintaan baru, dan itu tanda alatnya benar-benar dipakai.', 'You get a guide, 30 days of fixes and a results log others can re-check. New requests usually follow, which is the sign the tool is actually being used.') }
    ],
    research: {
      title: L('Efisiensi energi dan prediksi perawatan robot pengelasan', 'Energy efficiency and predictive maintenance for welding robots'),
      text: L('Tesis S2 saya mencoba menyambungkan tiga hal yang biasanya dilaporkan sendiri-sendiri: berapa lama robot berhenti, berapa energi yang habis untuk tiap kilo kawat, dan kapan consumable harus diganti sebelum rusak.', 'My master’s thesis connects three things usually reported separately: robot stop time, energy per unit of weld output, and when consumables need changing.'),
      points: [
        [L('Metrik energi', 'Energy metric'), L('Specific energy consumption: kWh per satuan kawat pengelasan yang terdeposit.', 'Specific energy consumption: kWh per unit of wire deposited.')],
        [L('Emisi', 'Emissions'), L('Scope 2 berbasis lokasi mengikuti GHG Protocol.', 'Location-based Scope 2 following the GHG Protocol.')],
        [L('Model', 'Models'), L('LSTM dibandingkan dengan regresi linear dan polinomial untuk memperkirakan sisa umur (RUL).', 'LSTM compared with linear and polynomial regression for remaining useful life (RUL).')],
        [L('Ukuran galat', 'Error measure'), L('MAE, karena lebih mudah dibaca orang lapangan daripada RMSE.', 'MAE, because shop-floor people read it more easily than RMSE.')],
        [L('Status', 'Status'), L('Data mulai terambil otomatis dari sebagian robot. Hasil belum saya publikasikan sebelum validasinya selesai.', 'Data is now captured automatically from some robots. I am not publishing results before validation is complete.')]
      ]
    },
    faq: [
      [L('Bagaimana cara kerjanya?', 'How does the work happen?'), L('Jarak jauh dan tertulis. Saya mengerjakannya malam hari dan akhir pekan (WIB). Seminggu sekali ada update tertulis, dan kalau perlu kita telepon sebentar.', 'Remotely and in writing. I work evenings and weekends (UTC+7). There is a written update once a week, and a short call when needed.')],
      [L('Bisa datang ke lokasi?', 'Can you come on site?'), L('Bisa, akhir pekan untuk area Jabodetabek dan sekitarnya. Di luar itu ongkos perjalanannya dihitung terpisah.', 'Yes, on weekends around Greater Jakarta. Further away, travel is quoted separately.')],
      [L('Ada versi gratisnya?', 'Is there a free version?'), L('Ada. Tiga alat kecil untuk Design Engineer, HRD, dan Marketing boleh dipakai terus tanpa bayar. Datanya tersimpan di browser masing-masing. Kalau nanti butuh semua bagian tersambung, baru pindah ke versi lengkap.', 'Yes. Three small tools for Design Engineers, HR and Marketing are free to keep using. Data stays in each person’s browser. When you need every department connected, move to the full version.')],
      [L('WiFi kami cuma di kantor. Masih bisa?', 'Our WiFi only covers the office. Will it work?'), L('Bisa. Versi lengkap bisa jalan di server lokal seperti NAS di kantor, dan orang produksi cukup lapor lewat WhatsApp. Kalau nanti LAN diperluas, tablet di workshop tinggal membuka alamat yang sama.', 'Yes. The full version runs on a local server such as an office NAS, and the shop floor reports through WhatsApp. If the LAN is extended later, a workshop tablet just opens the same address.')],
      [L('Usaha saya kecil. Masih cocok?', 'My business is small. Is it still a fit?'), L('Cocok. Paket Rapikan Bengkel dan Bedah Data memang dibuat untuk UMKM dan bengkel yang mau naik kelas tanpa beli sistem mahal.', 'Yes. The Workshop Tidy-up and Data Review packages exist for small businesses and workshops that want to level up without buying an expensive system.')],
      [L('Data kami rahasia.', 'Our data is confidential.'), L('Saya siap tanda tangan NDA. Nama part, pemasok, dan harga boleh disamarkan, karena yang saya butuhkan strukturnya. File saya hapus setelah proyek selesai.', 'I am happy to sign an NDA. Mask part names, suppliers and prices if you like; I only need the structure. Files are deleted when the project ends.')],
      [L('Pembayarannya bagaimana?', 'How does payment work?'), L('Bedah Data dibayar di awal. Proyek lain 50% di awal dan 50% saat serah terima, pakai invoice. LABORU Work System bisa langganan bulanan atau beli putus, setelah uji coba gratis 3 bulan.', 'The Data Review is paid upfront. Other projects are 50% upfront and 50% at hand-over, with an invoice. LABORU Work System is monthly or a one-off licence, after a free 3-month trial.')],
      [L('Kalau ada yang error setelah serah terima?', 'What if something breaks after hand-over?'), L('Perbaikan bug gratis 30 hari. Kalau lingkupnya berubah, kita bicarakan sebagai pekerjaan baru.', 'Bug fixes are free for 30 days. If the scope changes, we treat it as new work.')],
      [L('Bisa mulai dari Excel yang sudah kami pakai?', 'Can you start from the Excel we already use?'), L('Bisa, dan memang itu yang saya sarankan. Alat yang mengikuti kebiasaan tim lebih mungkin dipakai.', 'Yes, and that is what I recommend. A tool that follows the team’s habits is more likely to be used.')],
      [L('Anda masih bekerja penuh waktu. Kalau nanti sibuk, sistemnya bagaimana?', 'You still have a full-time job. What happens to the system if you get busy?'), L('Sistemnya berjalan di komputer atau server Anda sendiri, tidak bergantung pada server saya. Saat serah terima, semua file dan panduan pemakaian ikut diserahkan, dan tim Anda dilatih sampai bisa memakainya tanpa saya.', 'The system runs on your own computer or server, not on mine. At hand-over you get every file and a user guide, and your team is trained until it can run without me.')],
      [L('Apakah demo ini memakai data pabrik tempat Anda bekerja?', 'Do these demos use data from the plant where you work?'), L('Tidak. Semua demo dibangun ulang dari nol dengan pabrik motor listrik fiktif: nama part, kode item, orang, dan angkanya rekaan. Yang saya bawa hanya pengalaman cara menyelesaikan masalahnya.', 'No. Every demo was rebuilt from scratch around a fictional electric-motorcycle plant: part names, item codes, people and numbers are made up. What I bring is the experience of how to solve the problem.')],
      [L('Pekerjaan apa yang tidak Anda ambil?', 'What work do you not take?'), L('Pekerjaan yang bersinggungan dengan pemberi kerja saya, pemasoknya, atau pesaing langsungnya, dan pekerjaan yang mengharuskan saya hadir di lokasi pada jam kerja.', 'Work that touches my employer, its suppliers or its direct competitors, and work that needs me on site during working hours.')]
    ]
  };
})();

/* ---------------- tampilan utama (Ringkas = garis besar, Mendalam = semua) ---------------- */
(function () {
  'use strict';
  var L = function (id, en) { return { id: id, en: en }; }, S = window.SITE;
  S.v2 = {
    hello: L('Halo, saya', 'Hello, I’m'),
    bigword: 'PORTOFOLIO',
    role: L('Production engineer · sistem data untuk pabrik & workshop', 'Production engineer · data systems for plants & workshops'),
    line: L('Saya mengubah data pabrik yang tercecer di buku, Excel, dan grup WhatsApp menjadi jawaban: order mana yang bakal telat, kenapa mesin sering berhenti, dan berapa biaya prosesnya sebenarnya.', 'I turn plant data scattered across notebooks, Excel and WhatsApp groups into answers: which orders will be late, why machines keep stopping, and what a process really costs.'),
    see: L('Lihat karya', 'See the work'),
    heroFeat: [
      ['wrench', L('Teknik', 'Engineering'), L('Pengelasan, CNC, inspeksi, Bill of Material, dan estimasi biaya.', 'Welding, CNC, inspection, bills of material and cost estimates.')],
      ['board', L('Manajemen & planning', 'Management & planning'), L('Memimpin tim, rapat lintas departemen, dan persiapan audit ISO.', 'Leading teams, cross-department meetings and ISO audit preparation.')],
      ['chart', L('Data & otomasi', 'Data & automation'), L('Catatan manual menjadi dashboard yang mudah dianalisis.', 'Handwritten records turned into dashboards that are easy to analyse.')]
    ],
    stats: [[L('sejak', 'since'), '2016', L('di dunia manufaktur', 'in manufacturing')], ['7', '', L('pabrik & bengkel tempat saya belajar dan bekerja', 'plants and shops I’ve learned and worked in')], ['10', '', L('alat yang bisa langsung dicoba', 'tools you can try right now')]],
    places: L('Pernah belajar dan bekerja di', 'Learned and worked at'),
    placeList: ['smk', 'lintech', 'ispat', 'unesa', 'garnesa', 'pal', 'drb', 'gen', 'kawamura', 'hcmi', 'laboru'],
    s1: { n: '01 / KARYA', a: L('Lihat dulu,', 'Look first,'), b: L('baru membaca.', 'read later.'), lead: L('Cuplikan alat yang saya bangun. Klik untuk memperbesar. Semua demo saya bangun ulang dari nol di luar jam kerja, memakai pabrik motor listrik fiktif. Tidak ada data, kode, drawing, atau proses dari pemberi kerja mana pun.', 'Previews of tools I’ve built. Click to enlarge. I rebuilt every demo from scratch outside working hours, around a fictional electric-motorcycle plant. No data, code, drawings or processes from any employer.') },
    filters: [['all', L('Semua', 'All')], ['analitik', L('Analitik', 'Analytics')], ['workflow', L('Fasilitas & workflow', 'Facility & workflow')], ['bom', 'Bill of Material'], ['sistem', L('ERP, ISO & optimasi', 'ERP, ISO & optimisation')], ['laboru', L('Game & produk', 'Games & products')]],
    s3: { n: '02 / SINGKATNYA', a: L('Paham prosesnya.', 'I know the process.'), b: L('Rapi hasilnya.', 'I tidy the result.'),
      text: L('Sejak 2016 saya berpindah posisi di manufaktur: welder, programmer CNC, QC, sampai production engineer. Saya terbiasa memulai dari kondisi yang berantakan sampai menjadi rapi dan maksimal.', 'Since 2016 I’ve moved through manufacturing roles: welder, CNC programmer, QC, production engineer. I’m used to starting from a messy situation and leaving it tidy and running at its best.'),
      pillars: [
        [L('Visualisasi', 'Visualisation'), L('Dari catatan manual atau Excel menjadi tampilan yang lebih enak dilihat dan mudah dianalisis.', 'From handwritten notes or Excel to views that are easier to read and analyse.'), 'eye'],
        [L('Otomatisasi', 'Automation'), L('Process reduction: langkah berulang dipangkas, laporan tersusun sendiri.', 'Process reduction: repeated steps cut, reports that build themselves.'), 'gear'],
        [L('Analisis', 'Analysis'), L('Data mesin dan produksi diurutkan sampai penyebab terbesarnya terlihat.', 'Machine and production data ranked until the biggest cause shows.'), 'chart'],
        [L('Efisiensi', 'Efficiency'), L('Cost reduction: waktu proses, consumable, dan biaya dihitung dengan asumsi tertulis.', 'Cost reduction: process time, consumables and cost worked out with written assumptions.'), 'coin'],
        [L('Optimasi', 'Optimisation'), L('Kaizen berkelanjutan: 5S, Poka-Yoke, dan alur kerja yang lebih ringkas.', 'Continuous kaizen: 5S, poka-yoke and leaner work flows.'), 'up'],
        [L('Hemat energi', 'Energy saving'), L('Dekarbonisasi: energi per hasil kerja dan emisi diukur, lalu diturunkan.', 'Decarbonisation: energy per output and emissions measured, then reduced.'), 'leaf']
      ],
      stdLbl: L('Terbiasa bekerja dengan standar Jepang', 'Used to Japanese standards'),
      std: ['5S', 'Kaizen', 'K3 · Safety', 'Poka-Yoke', 'ISO 9001', 'ISO 45001'],
      who: L('Yang saya suka: membereskan proses yang berantakan, baik di pabrik besar, organisasi, maupun bengkel kecil yang ingin naik kelas.', 'What I enjoy: untangling messy processes, whether in a large plant, an organisation, or a small workshop that wants to level up.'),
      quote: L('Tidak ada yang tidak bisa. Tinggal mau atau tidak.', 'Nothing is impossible to learn. It comes down to whether you want to.') },
    s2: { n: '03 / PENCAPAIAN', a: L('Pencapaian', 'My'), b: L('saya.', 'achievements.'), bigSub: L('Juara 1 nasional, Sistem Kemudi & Pengereman, KMHE 2020', 'National 1st place, Steering & Braking, KMHE 2020') },
    /* [tahun, judul, keterangan, link opsional] */
    awards: [
      ['2020', L('Juara 1 Sistem Kemudi & Pengereman', '1st place, Steering & Braking'), L('Kontes Mobil Hemat Energi nasional, kategori Urban · saya General Manager tim', 'National energy-efficient car contest, Urban class · I was team General Manager')],
      ['2020', L('Lolos Shell Eco-marathon Asia', 'Qualified for Shell Eco-marathon Asia'), L('Lolos fase 3, lalu ikut Pitch the Future di Virtual League 2021', 'Passed phase 3, then joined Pitch the Future in the 2021 Virtual League'), 'https://www.shellecomarathon.com/'],
      ['2019', L('Juara 3 Urban Diesel · 87 km/liter', '3rd place, Urban Diesel · 87 km/litre'), L('KMHE 2019 di Universitas Negeri Malang · tim inti chassis dan time keeper', 'KMHE 2019 in Malang · core chassis team and time keeper'), 'https://unesa.ac.id/persiapan-terbatas-garnesa-racing-team-sabet-juara-3-kategori-urban-diesel-kmhe-2019/']
    ],
    s4: { n: '04 / PERJALANAN', a: L('Membuat semuanya', 'Making everything'), b: L('terukur.', 'measurable.'), w1: L('Kemenangan kecil.', 'Little wins.'), w2: L('Arti besar.', 'Big meaning.') },
    /* garis besar untuk Ringkas */
    outline: [
      ['2016', L('Mulai di welding engineering', 'Started in welding engineering'), L('SMK Teknik Pengelasan Kapal', 'Ship welding school')],
      ['2018', L('Kuliah dan tim mobil hemat energi', 'University and an energy-efficient car team'), L('UNESA · Garnesa Racing Team', 'UNESA · Garnesa Racing Team')],
      ['2021', L('Masuk dunia kerja', 'Started working'), L('Stockpile, CNC, quality control', 'Stockpile, CNC, quality control')],
      ['2024', L('Production engineer', 'Production engineer'), L('Pabrik alat berat, Cikarang', 'Heavy-equipment plant, Cikarang'), 1],
      ['2025', L('S2 dan LABORU', 'Master’s and LABORU'), L('Riset robot pengelasan · produk digital', 'Welding robot research · digital products')]
    ],
    wins: [L('Lulus S1 dalam 7 semester', 'Finished my bachelor’s in 7 semesters'), L('Memimpin sekitar 50 orang lewat 5 kepala divisi', 'Led about 50 people through 5 division heads'), L('Ikut membangun robot pembantu pasien COVID-19', 'Helped build a COVID-19 patient-care robot'), L('IPK S2 sementara 3,87 sambil kerja penuh waktu', 'Master’s GPA 3.87 so far while working full time')],
    nudge: { a: L('Ini versi singkatnya.', 'That’s the short version.'), text: L('Yang tidak muat di sini ada di Mendalam: cerita di balik tiap pekerjaan, cara saya membereskan masalah, studi kasus lengkap, riwayat, dan produk.', 'The full version lives in Deep dive: case studies, how I work, full history, education, certificates and products.'), cta: L('Buka versi lengkap', 'Open the full version'), bubble: L('Yang detail ada di sebelah. Ayo saya antar.', 'The details are next door. Let me take you.') },
    s5: { n: '05 / DI LUAR JAM KERJA', a: L('Saya juga', 'I also'), b: L('membuat game.', 'make games.'), text: L('LABORU itu game kantor pixel untuk mengatur kerja, kebiasaan, dan uang. Labo, si bulat hijau di pojok kanan bawah, adalah maskotnya.', 'LABORU is a pixel office game for organising work, habits and money. Labo, the round green one in the bottom corner, is its mascot.'), cta: L('Mengenal LABORU', 'Meet LABORU') },
    s6: { a: L('Mari', 'Let’s'), b: L('berdiskusi.', 'talk.'), text: L('Mau tanya, ajak kerja sama, atau sekadar berkenalan? Kirim pesan saja. Saya balas sendiri, biasanya malam hari.', 'Want to ask something, work together, or just say hi? Send a message. I reply myself, usually in the evening.'),
      side: L('Belum yakin mau tanya apa? Labo bisa bantu cari jawabannya dulu.', 'Not sure what to ask yet? Labo can help you find the answer first.'),
      deep: L('Butuh detail lengkap? Buka versi Mendalam.', 'Need the full detail? Open the Deep dive.') },
    deepIntro: L('Versi lengkap · cerita, cara kerja, dan studi kasus', 'Full version · the story, the way I work, and case studies'),
    close: L('Tutup', 'Close'), prev: L('Sebelumnya', 'Previous'), next: L('Berikutnya', 'Next'), open: L('Buka demo', 'Open demo'), readCase: L('Baca studi kasus', 'Read the case study')
  };
  /* w×h = ukuran asli gambar, supaya tampil proporsional tanpa terpotong */
  var W = [720, 450], P = [360, 613], H = [720, 405];
  S.gallery = [
    { f: 'ws-overview', t: 'sistem', demo: 'demos/work-system/index.html', cap: L('LABORU Work System · ringkasan direktur', 'LABORU Work System · director overview'), s: W },
    { f: 'ws-nego', t: 'sistem', demo: 'demos/work-system/index.html#knego', cap: L('Estimasi & nego by data', 'Data-driven estimate & negotiation'), s: W },
    { f: 'ws-absensi', t: 'sistem', demo: 'demos/work-system/index.html#kat', cap: L('Absensi: jam masuk jadi kondisi & kapasitas', 'Attendance: clock-in becomes condition & capacity'), s: W },
    { f: 'rw-l3d', t: 'analitik', c: 'robot-welding', cap: L('Robot Welding · layout pabrik 3D dengan status robot', 'Robot Welding · 3D plant layout with robot status'), s: W },
    { f: 'bom-k3d', t: 'bom', c: 'bom-engineering', cap: L('Estimasi deposit las dari model 3D', 'Weld deposit estimate from the 3D model'), s: W },
    { f: 'fac-appr', t: 'workflow', c: 'facility-workshop', cap: L('Approval drawing 3D dengan area kritis', '3D drawing approval with critical areas'), s: W },
    { f: 'rw-r3d', t: 'analitik', c: 'robot-welding', cap: L('Robot 3D dan simulasi program las', '3D robot and weld program simulation'), s: W },
    { f: 'bom-l3d', t: 'bom', c: 'bom-engineering', cap: L('Layout pabrik motor listrik 3D', '3D electric-motorcycle plant layout'), s: W },
    { f: 'rw-pred', t: 'analitik', c: 'robot-welding', cap: L('Prediksi consumable dan stop time (tiga model)', 'Consumable and stop-time prediction (three models)'), s: W },
    { f: 'fac-cal', t: 'workflow', c: 'facility-workshop', cap: L('Jadwal kalibrasi dan masa pakai', 'Calibration and service-life schedule'), s: W },
    { f: 'bom-p3d', t: 'bom', c: 'bom-engineering', cap: L('Estimasi luas pengecatan dari model 3D', 'Paint area estimate from the 3D model'), s: W },
    { f: 'rw-sum', t: 'analitik', c: 'robot-welding', cap: L('Ringkasan OEE dan penyebab berhenti', 'OEE summary and stop causes'), s: W },
    { f: 'fac-fd', t: 'workflow', c: 'facility-workshop', cap: L('Daftar fasilitas, jig, dan drawing', 'Facility, jig and drawing list'), s: W },
    { f: 'bom-m3d', t: 'bom', c: 'bom-engineering', cap: L('Estimasi waktu machining dari model 3D', 'Machining time estimate from the 3D model'), s: W },
    { f: 'fac-sum', t: 'workflow', c: 'facility-workshop', cap: L('Ringkasan workshop: telat, overdue, beban', 'Workshop summary: late, overdue, load'), s: W },
    { f: 'rw-crane', t: 'analitik', c: 'robot-welding', cap: L('Aktivitas hoist dan energi', 'Hoist activity and energy'), s: W },
    { f: 'bom-meet', t: 'bom', c: 'bom-engineering', cap: L('Rapat perubahan engineering dan MBOM', 'Engineering change meeting and MBOM'), s: W },
    { f: 'fac-wo', t: 'workflow', c: 'facility-workshop', cap: L('Work order workshop', 'Workshop work orders'), s: W },
    { f: 'lb-title', t: 'laboru', cap: L('LABORU · layar judul', 'LABORU · title screen'), s: P, link: 'laboru' },
    { f: 'erp-order', t: 'sistem', demo: 'demos/laboru-erp/index.html#order', cap: L('LABORU ERP · order, estimasi & strategi', 'LABORU ERP · order, estimate & strategy'), s: W },
    { f: 'iso-overview', t: 'sistem', demo: 'demos/iso-ready/index.html', cap: L('Persiapan audit ISO · kesiapan per klausul', 'ISO audit prep · readiness per clause'), s: W },
    { f: 'op-overview', t: 'sistem', demo: 'demos/optimasi/index.html', cap: L('Optimasi perusahaan · biaya, energi, 5S', 'Company optimisation · cost, energy, 5S'), s: W },
    { f: 'lb-lobby', t: 'laboru', cap: L('LABORU · lobi kantor pixel', 'LABORU · pixel office lobby'), s: H, link: 'laboru' },
    { f: 'lb-ratrace', t: 'laboru', cap: L('LABORU · game rat race', 'LABORU · rat-race game'), s: P, link: 'laboru' },
    { f: 'lb-quest', t: 'laboru', cap: L('LABORU · papan quest', 'LABORU · quest board'), s: H, link: 'laboru' },
    { f: 'lb-pet', t: 'laboru', cap: L('LABORU · peliharaan Labo', 'LABORU · Labo the pet'), s: P, link: 'laboru' },
    { f: 'erp-proj', t: 'sistem', demo: 'demos/laboru-erp/index.html#proyek', cap: L('LABORU ERP · alur proyek ISO 9001', 'LABORU ERP · ISO 9001 project flow'), s: W },
    { f: 'erp-wa', t: 'sistem', demo: 'demos/laboru-erp/index.html#wa', cap: L('LABORU ERP · pusat WhatsApp & bot', 'LABORU ERP · WhatsApp hub and bot'), s: W },
    { f: 'erp-dash', t: 'sistem', demo: 'demos/laboru-erp/index.html', cap: L('LABORU ERP · dashboard & saran keputusan', 'LABORU ERP · dashboard and decision tips'), s: W },
    { f: 'op-5s', t: 'sistem', demo: 'demos/optimasi/index.html#5s', cap: L('Audit 5S per area', '5S audit per area'), s: W },
    { f: 'iso-find', t: 'sistem', demo: 'demos/iso-ready/index.html#temuan', cap: L('Temuan audit dan CAPA', 'Audit findings and CAPA'), s: W },
    { f: 'op-cost', t: 'sistem', demo: 'demos/optimasi/index.html#biaya', cap: L('Kalkulator biaya per unit', 'Unit cost calculator'), s: W },
    { f: 'op-energy', t: 'sistem', demo: 'demos/optimasi/index.html#energi', cap: L('Energi dan emisi CO₂', 'Energy and CO₂ emissions'), s: W },
    { f: 'iso-check', t: 'sistem', demo: 'demos/iso-ready/index.html#checklist', cap: L('Checklist klausul ISO', 'ISO clause checklist'), s: W },
    { f: 'lb-hub', t: 'laboru', cap: L('Company System Hub', 'Company System Hub'), s: W, link: 'laboru' },
    { f: 'ws-timeline', t: 'sistem', demo: 'demos/work-system/index.html#ktl', cap: L('Timeline order, rencana vs aktual', 'Order timeline, plan vs actual'), s: W },
    { f: 'ws-meeting', t: 'sistem', demo: 'demos/work-system/index.html#kmeet', cap: L('Meeting mingguan format tabel', 'Weekly meeting in table format'), s: W },
    { f: 'ws-3d', t: 'sistem', demo: 'demos/work-system/index.html#k3d', cap: L('Produk 3D untuk presentasi ke customer', '3D products for customer presentations'), s: W },
    { f: 'ws-iso', t: 'sistem', demo: 'demos/work-system/index.html#kiso', cap: L('Paket audit ISO 9001 & 45001 satu klik', 'One-click ISO 9001 & 45001 audit pack'), s: W },
    { f: 'ws-database', t: 'sistem', demo: 'demos/work-system/index.html#kdb', cap: L('Database proyek untuk bahan nego', 'Project database for negotiation'), s: W },
    { f: 'ws-tool-de', t: 'sistem', demo: 'demos/work-system/tools/design-engineer.html', cap: L('Gratis · Design Engineer Harian', 'Free · Design Engineer Daily'), s: W },
    { f: 'ws-tool-hrd', t: 'sistem', demo: 'demos/work-system/tools/hrd-absensi.html', cap: L('Gratis · HRD Absensi & Kondisi', 'Free · HR Attendance & Condition'), s: W },
    { f: 'ws-tool-mkt', t: 'sistem', demo: 'demos/work-system/tools/marketing.html', cap: L('Gratis · Marketing Pipeline', 'Free · Marketing Pipeline'), s: W },
    { f: 'lb-ebook', t: 'laboru', cap: L('Ebook pixel-art 500 halaman', '500-page pixel-art ebook'), s: [720, 1018], link: 'laboru' }
  ];
  /* ===== Penawaran (mode Mendalam) ===== */
  S.offers = [
    { k: 'monitor', icon: 'monitor', n: L('Smart Monitoring', 'Smart Monitoring'), tag: L('Lihat kondisi mesin dan produksi tanpa keliling pabrik.', 'See machine and production status without walking the floor.'),
      pain: L('Mesin berhenti baru ketahuan saat target lewat. Angka OEE dan energi diperdebatkan di rapat.', 'Stops are noticed after the target is missed. OEE and energy numbers get argued in meetings.'),
      build: [L('Data dari operator, PLC/robot, atau sensor sederhana', 'Data from operators, PLC/robots or simple sensors'), L('Dashboard OEE, stop time, alarm, kWh per unit', 'OEE, stop time, alarm and kWh-per-unit dashboard'), L('Peringatan WhatsApp saat mesin berhenti terlalu lama', 'WhatsApp alerts when a machine stops too long')],
      demos: [['demos/robot-welding/index.html', L('Robot Welding Monitoring', 'Robot Welding Monitoring')], ['demos/optimasi/index.html#energi', L('Energi & CO₂', 'Energy & CO₂')]], svc: 'monitor', lab: 'monitor' },
    { k: 'auto', icon: 'auto', n: L('Smart Automation', 'Smart Automation'), tag: L('Pekerjaan berulang dipangkas, waktu proses turun.', 'Repetitive work cut, process time down.'),
      pain: L('Admin mengetik ulang laporan, follow-up lewat chat satu per satu, PO dibuat manual.', 'Admins retype reports, chase follow-ups one chat at a time, and raise POs by hand.'),
      build: [L('Laporan harian dan rekap rapat yang tersusun sendiri', 'Daily reports and meeting recaps that build themselves'), L('PO otomatis dari stok minimum', 'Automatic POs from minimum stock'), L('Perintah kerja dan laporan lewat WhatsApp', 'Work orders and reports over WhatsApp')],
      demos: [['demos/laboru-erp/index.html#wa', L('Pusat WhatsApp & bot', 'WhatsApp hub & bot')], ['demos/bom-engineering/index.html', L('Rekap rapat otomatis', 'Automatic meeting recap')]], svc: 'automation', lab: 'auto' },
    { k: 'tools', icon: 'tools', n: L('Advanced Engineering Tools', 'Advanced Engineering Tools'), tag: L('Estimasi biaya, Bill of Material, dan dokumen mutu yang terukur.', 'Measured costing, bills of material and quality documents.'),
      pain: L('Penawaran dihitung pakai perkiraan, konversi Bill of Material bergantung satu orang, audit ISO serba mendadak.', 'Quotes rely on guesses, BOM conversion depends on one person, and ISO audits are always a rush.'),
      build: [L('Estimasi dari model 3D: deposit las, luas cat, machining', 'Estimates from 3D models: weld deposit, paint area, machining'), L('Generator Bill of Material dengan aturan yang bisa diubah', 'A BOM generator with editable rules'), L('Checklist dan dokumen ISO 9001/45001', 'ISO 9001/45001 checklists and documents')],
      demos: [['demos/bom-engineering/index.html', L('BOM Engineering', 'BOM Engineering')], ['demos/optimasi/index.html#biaya', L('Kalkulator biaya', 'Cost calculator')], ['demos/iso-ready/index.html', L('Persiapan audit ISO', 'ISO audit prep')]], svc: 'costing', lab: 'tools' },
    { k: 'reverse', icon: 'reverse', n: L('Reverse Engineering', 'Reverse Engineering'), tag: L('Part atau jig tanpa gambar, dibuat ulang dengan ukuran yang benar.', 'Parts or jigs without drawings, remade to the right size.'),
      pain: L('Part rusak harus dibuat ulang, tapi gambarnya hilang. Hasil tiruan sering tidak pas.', 'A broken part must be remade, but the drawing is gone. Copies often don’t fit.'),
      build: [L('Ukur ulang dengan alat ukur presisi atau dari hasil scan', 'Re-measure with precision gauges or from a scan'), L('Model 3D dan gambar kerja 2D bertoleransi', 'A 3D model and a toleranced 2D drawing'), L('Siap untuk fabrikasi, CNC, atau vendor', 'Ready for fabrication, CNC or a vendor')],
      demos: [['#lab', L('Lihat di Lab 3D', 'See it in the 3D lab')]], svc: 'reverse', lab: 'reverse' }
  ];
  /* Target pelanggan, urut prioritas closing. Link personal: ?untuk=<key> */
  S.segments = [
    { k: 'workshop', n: L('Workshop & fabrikasi', 'Workshops & fabrication'), pain: L('Order menumpuk, tidak ada yang ditolak, tapi susah memilih mana yang didahulukan. Harga dan waktu selesai masih perkiraan, progres harus ditanya terus ke mandor.', 'Orders pile up and none are refused, yet prioritising is hard. Prices and finish dates are guesses, and progress means chasing the foreman.'),
      win: L('Estimasi harga dan jadwal yang terukur, progres terlihat tanpa menelepon mandor.', 'Measured prices and schedules, progress visible without calling the foreman.'),
      offers: ['auto', 'tools', 'reverse'], demos: [['demos/laboru-erp/index.html#order', L('LABORU ERP · order & estimasi', 'LABORU ERP · order & estimate')], ['demos/optimasi/index.html#biaya', L('Kalkulator biaya per unit', 'Unit cost calculator')], ['demos/optimasi/index.html#5s', L('Audit 5S bengkel', 'Workshop 5S audit')]] },
    { k: 'supplier', n: L('Supplier komponen pabrik', 'Factory component suppliers'), pain: L('Pelanggan pabrik menuntut mutu, dokumen, dan ketepatan kirim. Harga harus bersaing tapi biaya sebenarnya belum terhitung rinci.', 'Factory customers demand quality, documents and on-time delivery. Prices must compete while true costs are not yet itemised.'),
      win: L('Dokumen mutu siap audit, biaya per part jelas, pengiriman terpantau.', 'Audit-ready quality documents, clear cost per part, tracked deliveries.'),
      offers: ['tools', 'auto', 'monitor'], demos: [['demos/iso-ready/index.html', L('Persiapan audit ISO', 'ISO audit preparation')], ['demos/optimasi/index.html#biaya', L('Estimasi biaya per part', 'Cost per part')], ['demos/laboru-erp/index.html#proyek', L('QC & dokumen tiap tahap', 'QC & documents per stage')]] },
    { k: 'manufaktur', n: L('Manufaktur kecil–menengah', 'Small & mid-size manufacturers'), pain: L('Bill of Material diolah manual, perubahan engineering sering nyangkut, dan kapasitas produksi tidak terlihat jelas.', 'BOMs are handled by hand, engineering changes get stuck, and production capacity is unclear.'),
      win: L('Struktur produk rapi, perubahan terlacak, kapasitas dan biaya terlihat.', 'Clean product structures, tracked changes, visible capacity and cost.'),
      offers: ['tools', 'monitor', 'auto'], demos: [['demos/bom-engineering/index.html', L('Generator Bill of Material', 'Bill of Material generator')], ['demos/bom-engineering/index.html', L('Rapat perubahan engineering', 'Engineering change meeting')], ['demos/work-system/index.html', L('Sistem kerja pabrik', 'Factory work system')]] },
    { k: 'kontraktor', n: L('Kontraktor industri', 'Industrial contractors'), pain: L('Owner minta laporan progres rutin, material dan tenaga harus pas, dokumentasi lapangan tercecer di chat.', 'Owners want regular progress reports, materials and labour must fit, and site records are scattered in chats.'),
      win: L('Laporan progres yang rapi untuk owner, kebutuhan material dan tenaga terhitung.', 'Tidy progress reports for owners, calculated material and labour needs.'),
      offers: ['auto', 'tools', 'monitor'], demos: [['demos/laboru-erp/index.html#proyek', L('Alur proyek berfoto', 'Photo-backed project flow')], ['demos/laboru-erp/index.html#wa', L('Laporan lewat WhatsApp', 'Reports over WhatsApp')], ['demos/work-system/index.html', L('Sistem kerja terhubung', 'Connected work system')]] },
    { k: 'monitoring', n: L('Pabrik yang butuh monitoring', 'Plants that need monitoring'), pain: L('Mesin atau robot sering berhenti, penyebab terbesarnya belum pernah diurutkan, dan pemakaian energi tidak terpantau.', 'Machines or robots stop often, the biggest causes have never been ranked, and energy use is untracked.'),
      win: L('Penyebab berhenti terurut, energi per unit terlihat, tindakan perbaikan tercatat.', 'Ranked stop causes, visible energy per unit, logged countermeasures.'),
      offers: ['monitor', 'auto', 'tools'], demos: [['demos/robot-welding/index.html', L('Analitik robot las', 'Welding robot analytics')], ['demos/optimasi/index.html#energi', L('Energi & CO₂', 'Energy & CO₂')], ['demos/robot-welding/index.html', L('Register countermeasure', 'Countermeasure register')]] }
  ];
  S.engage = {
    steps: [[L('Ngobrol 20 menit', '20-minute call'), L('Gratis. Anda cerita masalahnya, saya tanya alur dan datanya.', 'Free. You describe the problem; I ask about the flow and the data.')], [L('Bedah & proposal', 'Review & proposal'), L('Dalam 2 hari kerja: lingkup, jadwal, harga tetap.', 'Within 2 working days: scope, schedule, fixed price.')], [L('Bangun bertahap', 'Build in stages'), L('Demo setiap minggu dengan data Anda. Arah bisa dikoreksi lebih awal.', 'A weekly demo on your data, so the direction can be corrected early.')], [L('Serah terima', 'Hand-over'), L('Pelatihan tim, panduan, dan 30 hari perbaikan gratis.', 'Team training, a guide, and 30 days of free fixes.')]],
    trust: [L('Siap tanda tangan NDA', 'Ready to sign an NDA'), L('Data tetap milik Anda', 'Your data stays yours'), L('Termin 50% di awal, 50% saat serah terima', '50% upfront, 50% at hand-over'), L('Latar engineer lapangan: las, CNC, QC, ISO, Bill of Material', 'Shop-floor engineering background: welding, CNC, QC, ISO, BOM')]
  };
  S.v2.sell = { n: 'SOLUSI', a: L('Pilih usaha Anda.', 'Pick your business.'), b: L('Saya tunjukkan yang relevan.', 'I’ll show what’s relevant.'), lead: L('Empat layanan unggulan dengan latar engineer lapangan. Setiap layanan punya demo yang bisa dicoba sekarang.', 'Four core services backed by shop-floor engineering. Each has a demo you can try right now.'),
    from: L('Mulai', 'From'), see3d: L('Lihat sorotan', 'See highlights'), quote: L('Minta penawaran', 'Ask for a quote'), copy: L('Salin link untuk dibagikan', 'Copy a link to share'), copied: L('Link tersalin', 'Link copied'), forU: L('Disiapkan untuk', 'Prepared for'), book: L('Jadwalkan 20 menit', 'Book 20 minutes'), pain: L('Yang biasa terjadi', 'What usually happens'), win: L('Yang Anda dapat', 'What you get'), try: L('Coba demo yang relevan', 'Try the relevant demos'), build: L('Yang saya bangun', 'What I build') };
  S.v2.lab = { n: '3D & PREDIKTIF', a: L('Sorotan dari aplikasi', 'Highlights from the apps'), b: L('yang saya bangun.', 'I have built.'), lead: L('Menu 3D untuk menghitung pengelasan, pengecatan, dan machining langsung dari model, serta grafik prediktif yang memperkirakan kapan mesin atau consumable perlu ditangani. Semua memakai data contoh.', '3D menus that compute welding, painting and machining straight from the model, plus predictive charts that estimate when a machine or consumable needs attention. All on sample data.') };
  /* sorotan: tambah item saat cuplikan aplikasi baru tersedia. kind: 3d | prediktif */
  S.highlights = [
    { f: 'rw-l3d', kind: '3d', href: 'demos/robot-welding/index.html', t: L('Layout pabrik 3D dengan status robot', '3D plant layout with robot status'), d: L('Setiap sel robot las ditempatkan di lantai produksi 3D; warnanya mengikuti status terakhir.', 'Every welding cell sits on a 3D shop floor, coloured by its latest status.') },
    { f: 'rw-r3d', kind: '3d', href: 'demos/robot-welding/index.html', t: L('Robot 3D & simulasi program las', '3D robot & weld program simulation'), d: L('Program las diputar ulang pada model robot untuk mengecek jalur dan waktu siklus.', 'The weld program is replayed on a robot model to check the path and cycle time.') },
    { f: 'rw-pred', kind: 'prediktif', href: 'demos/robot-welding/index.html', t: L('Prediksi consumable dan stop time', 'Consumable and stop-time prediction'), d: L('Tiga model (linear, kuadratik, Holt) dibandingkan dengan galat MAE untuk memperkirakan kapan consumable diganti dan berapa jam berhenti.', 'Three models (linear, quadratic, Holt) compared by MAE to estimate when consumables need changing and how many hours will be lost.') },
    { f: 'bom-k3d', kind: '3d', href: 'demos/bom-engineering/index.html', t: L('Estimasi deposit las dari model 3D', 'Weld deposit estimate from the 3D model'), d: L('Panjang dan ukuran las dibaca dari model part untuk menghitung berat kawat dan waktu las.', 'Weld length and size are read from the part model to compute wire weight and weld time.') },
    { f: 'bom-p3d', kind: '3d', href: 'demos/bom-engineering/index.html', t: L('Estimasi pengecatan dari model 3D', 'Painting estimate from the 3D model'), d: L('Luas permukaan per sisi dihitung dari model untuk kebutuhan cat dan waktu proses.', 'Surface area per face is computed from the model for paint usage and process time.') },
    { f: 'bom-m3d', kind: '3d', href: 'demos/bom-engineering/index.html', t: L('Estimasi machining dari model 3D', 'Machining estimate from the 3D model'), d: L('Fitur yang perlu dimesin dikenali dari model, lalu waktu prosesnya diperkirakan.', 'Features that need machining are found on the model, then their process time is estimated.') },
    { f: 'fac-appr', kind: '3d', href: 'demos/facility-workshop/index.html', t: L('Approval drawing 3D & area kritis', '3D drawing approval & critical areas'), d: L('Area kritis ditandai di drawing sebelum jig atau fasilitas disetujui.', 'Critical areas are marked on the drawing before a jig or facility is approved.') },
    { f: 'fac-cal', kind: 'prediktif', href: 'demos/facility-workshop/index.html', t: L('Kalibrasi & masa pakai', 'Calibration & service life'), d: L('Jatuh tempo kalibrasi dan sisa masa pakai fasilitas terlihat jauh hari.', 'Calibration due dates and remaining service life are visible well ahead.') },
    { f: 'op-overview', kind: 'prediktif', href: 'demos/optimasi/index.html', t: L('Tren biaya & energi per unit', 'Cost & energy per unit trends'), d: L('Indeks biaya dan kWh per unit terhadap target, untuk melihat dampak tiap perbaikan.', 'Cost index and kWh per unit against target, to see the impact of each improvement.') }
  ];
  S.v2.ks = { a: L('Cara kerja sama', 'How we work'), b: L('jelas dari awal.', 'clear from day one.'), lead: L('Mulai dari satu masalah. Tidak perlu ganti sistem, tidak perlu kontrak panjang.', 'Start with one problem. No system replacement, no long contract.'), book: L('Jadwalkan 20 menit gratis', 'Book a free 20-minute call'), price: L('Lihat harga jasa', 'See service prices') };
  S.v2.lineDeep = L('Saya membantu workshop, supplier, dan pabrik kecil–menengah memangkas waktu proses, biaya, dan energi. Alatnya dibangun oleh engineer yang pernah memegang pengelasan, CNC, QC, ISO, dan Bill of Material di lapangan.', 'I help workshops, suppliers and small-to-mid plants cut process time, cost and energy, with tools built by an engineer who has done welding, CNC, QC, ISO and bills of material on the floor.');
  S.hero = ['rw-l3d', 'bom-k3d', 'fac-appr', 'lb-hub'];
})();
