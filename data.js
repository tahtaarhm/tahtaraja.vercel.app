/* ============================================================
   SEMUA KONTEN ADA DI FILE INI.
   - Ganti teks, tambah kartu, atau tambah foto permanen di sini.
   - Foto permanen: taruh file di folder images/ lalu tulis di "photos".
   ============================================================ */
window.PROFILE = {
  name: "Tahta Raja Humami Mu In",
  short: "Tahta Raja",
  photo: "images/foto-utama.jpg",
  photoAlt: "Tahta Raja Humami Mu In memakai setelan jas navy dan dasi biru, tangan bersilang, tersenyum",
  roles: ["Public Relations", "Event Management", "Public Speaking", "Leadership"],
  summary: "Saya adalah lulusan baru dari program sertifikasi CCIT FTUI dan mahasiswa tingkat akhir Jurusan Teknologi Informasi di Asia e University. Meskipun latar belakang akademis saya adalah di bidang Teknologi Informasi, saya telah mengembangkan minat yang kuat dalam bidang komunikasi, kepemimpinan, dan pengembangan organisasi. Oleh karena itu, saya secara aktif berpartisipasi dalam berbagai organisasi dan komite kampus untuk meningkatkan keterampilan interpersonal saya, termasuk berbicara di depan umum, pemecahan masalah, kerja sama tim, dan kepemimpinan. Pengalaman-pengalaman ini memungkinkan saya untuk menggabungkan pengetahuan teknis saya dengan keterampilan komunikasi dan kolaborasi yang kuat guna berkontribusi secara efektif dalam lingkungan yang beragam",
  contacts: [
    { label: "Email", value: "tahtarajahm@gmail.com", href: "mailto:tahtarajahm@gmail.com", copy: true },
    { label: "LinkedIn", value: "linkedin.com/in/tahta-raja-9345b7270", href: "https://www.linkedin.com/in/tahta-raja-9345b7270/" }
  ]
};

/* bidang: "kehumasan" | "event" | "pembicara"  -> dipakai tombol saring di atas */
window.ROWS = [
  { id: "kerja", title: "Kehumasan & Pengalaman Kerja", tags: ["kehumasan"], tile: ["#7a0f1a", "#1c0509"] },
  { id: "organisasi", title: "Kepanitiaan & Organisasi", tags: ["kehumasan", "event"], tile: ["#0f3b57", "#05131c"] },
  { id: "event", title: "Portofolio Event", tags: ["event"], tile: ["#5a1a52", "#16071a"] },
  { id: "pembicara", title: "Pembicara Undangan", tags: ["pembicara"], tile: ["#7a4a0a", "#1a0f03"] },
  { id: "pendidikan", title: "Pendidikan", tags: [], tile: ["#2d3a4a", "#0d1218"] },
  { id: "keahlian", title: "Keahlian", tags: [], tile: ["#3a2a6b", "#100b22"] }
];

window.ITEMS = [
  /* ---------- Kehumasan & kerja ---------- */
  {
    id: "shinergy", row: "kerja", mono: "STS", logo:"images/logo-shinergy.jpg",
    title: "Shine Through Synergy", role: "Intern Associate Public Relation",
    place: "Indonesia", period: "Mei – Agu 2026",
    description: "Magang di bidang kehumasan dengan fokus membangun dan menjaga hubungan dengan mitra eksternal untuk mendukung program Shinergy.",
    bullets: [
      "Membangun dan menjaga hubungan strategis dengan 20+ mitra eksternal: organisasi, komunitas, dan pemangku kepentingan.",
      "Memimpin penjajakan kemitraan, komunikasi, negosiasi, dan koordinasi untuk kolaborasi yang saling menguntungkan.",
      "Memperluas jaringan kemitraan dan memperkuat eksposur merek lewat kolaborasi strategis dan keterlibatan eksternal."
    ],
    skills: ["Partnership Development", "Negotiation & Networking", "Stakeholder Management", "Strategic Communication"],
    photos: []
},
  {
    id: "bemaco", row: "kerja", mono: "BR", logo: "images/logo-bemaco.png",
    title: "PT Bemaco Rekaprima", role: "Freelance Enumerator",
    place: "Bandung, survei di Jasinga", period: "Nov 2026",
    description: "Survei lapangan di area Jasinga untuk mengumpulkan data dan mengidentifikasi calon pelanggan baru, rata-rata 25 responden per hari dari rumah tangga maupun pelaku usaha.",
    bullets: [
      "Melakukan survei lapangan di wilayah Jasinga untuk pengumpulan data dan mengidentifikasi calon pelanggan baru, dengan mewawancarai rata-rata 25 responden per hari, baik dari rumah tangga maupun pelaku usaha.",
      "Menyesuaikan gaya komunikasi dengan berbagai responden, dari warga di rumah sampai perwakilan perusahaan, dengan sikap sopan dan profesional.",
      "Mewawancarai responden secara langsung dan mencatat jawaban mereka dengan jelas dan akurat sesuai dengan formulir dan prosedur survei.",
      "Menyusun hasil survei harian, melaporkannya ke tim, dan menjaga target harian."
    ],
    skills: ["Field Research", "Adaptive Communication", "Data Accuracy", "Time Management"],
    photos: [
      { src: "images/responden-1.jpeg", alt: "Foto dengan responden" },
      { src: "images/responden-2.jpeg", alt: "Foto dengan responden" },
      { src: "images/responden-3.jpeg", alt: "Foto dengan responden" },
    ]
    
  },

  /* ---------- Organisasi & kepanitiaan ---------- */
  {
    id: "salam-ui", row: "organisasi", mono: "SALAM",
    title: "SALAM UI 28", role: "Head of Public Relations",
    place: "Depok", period: "Mar – Des 2025",
    description: "Memimpin divisi humas SALAM UI 28, mengelola hubungan dengan pemangku kepentingan serta komunikasi internal dan eksternal.",
    bullets: [
      "Menjalin 25+ kemitraan media dengan berbagai organisasi dan institusi untuk mendukung promosi acara dan memperluas jangkauan audiens.",
      "Menginisiasi dan memfasilitasi 2 kunjungan studi banding dengan organisasi lain untuk bertukar wawasan dan praktik terbaik.",
      "Memimpin hubungan dengan pemangku kepentingan dan mengelola komunikasi internal dan eksternal untuk memperkuat jejaring dan citra publik SALAM UI."
    ],
    skills: ["Media Partnership", "Stakeholder Relations", "Public Image", "Leadership"],
    photos: [
      { src: "images/salam-ui-1.jpg", w: 512, h: 385, alt: "Foto bersama ratusan peserta dan panitia SALAM UI 28 di auditorium", pos: "50% 80%" },
      { src: "images/salam-ui-2.jpg", w: 800, h: 450, alt: "Sesi di acara SALAM UI 28 bersama pengisi acara dan panitia", pos: "50% 50%" },
      { src: "images/salam-ui-3.jpg", w: 512, h: 640, alt: "Poster kemitraan media SALAM UI 28: Mawlid for Earth, Sharia & Eco Wisdom", pos: "50% 30%" }
    ]
  },
  {
    id: "lembaga-dakwah", row: "organisasi", mono: "GO",
    title: "Grand Opening Lembaga Dakwah", role: "Project Officer",
    place: "Depok", period: "Apr – Mei 2025",
    description: "Memimpin panitia acara pembukaan yang dihadiri sekitar 100 peserta dari 15 organisasi.",
    bullets: [
      "Menyukseskan acara dengan sekitar 100 peserta dari 15 organisasi berbeda.",
      "Memimpin dan mengoordinasikan panitia, mengawasi perencanaan, logistik, dan pelaksanaan di lokasi.",
      "Membangun komunikasi dan koordinasi dengan perwakilan 15 organisasi agar kolaborasi dan partisipasi berjalan efektif."
    ],
    skills: ["Event Management", "Logistics", "Cross-organization Coordination", "Leadership"],
    photos: [
      { src: "images/lembaga-dakwah-1.jpg", w: 807, h: 605, alt: "Foto bersama panitia dan perwakilan organisasi di acara Grand Opening Lembaga Dakwah", pos: "50% 50%" },
      { src: "images/lembaga-dakwah-2.jpg", w: 776, h: 1035, alt: "Sesi pembacaan tilawah di acara Grand Opening Lembaga Dakwah", pos: "50% 60%" }
    ]
  },
  {
    id: "mtq-ui", row: "organisasi", mono: "MTQ",
    title: "MTQ UI 2024", role: "Project Officer",
    place: "Depok", period: "Jun – Nov 2024",
    description: "Memimpin 50+ anggota panitia lintas divisi untuk menjalankan MTQ UI 2024.",
    bullets: [
      "Memimpin dan mengoordinasikan 50+ anggota panitia di berbagai divisi agar acara terlaksana dengan efektif.",
      "Mengelola perencanaan acara dari awal sampai akhir: persiapan, koordinasi tim, hingga pelaksanaan di lokasi.",
      "Berkoordinasi dengan banyak pemangku kepentingan dan tim internal agar komunikasi lancar dan acara berjalan sukses."
    ],
    skills: ["Large Team Leadership", "End-to-end Event Planning", "Stakeholder Coordination"],
    photos: [
      { src: "images/mtq-ui-1.jpg", w: 585, h: 447, alt: "Penyerahan sertifikat kepada pemateri di acara MTQ UI 2024", pos: "50% 35%" },
      { src: "images/mtq-ui-2.jpg", w: 585, h: 428, alt: "Penyerahan sertifikat apresiasi di sela acara MTQ UI 2024", pos: "50% 35%" },
      { src: "images/mtq-ui-3.jpg", w: 427, h: 640, alt: "Berjabat tangan dengan tamu undangan di masjid kampus", pos: "50% 30%" },
      { src: "images/mtq-ui-4.jpg", w: 819, h: 586, alt: "Memberi sambutan di depan peserta MTQ UI 2024", pos: "50% 60%" },
      { src: "images/mtq-ui-5.jpg", w: 468, h: 323, alt: "Foto bersama panitia MTQ UI 2024", pos: "50% 50%" }
    ]
  },
  {
    id: "ccit-squad", row: "organisasi", mono: "CCIT",
    title: "CCIT Squad", role: "Vice Chairman",
    place: "Depok", period: "Sep 2023 – Agu 2024",
    description: "CCIT Squad adalah organisasi pemasaran resmi CCIT FTUI (Center for Computing and Information Technology, Fakultas Teknik, Universitas Indonesia). Tugasnya mempromosikan program pendidikan, kunjungan ke sekolah, dan meningkatkan kesadaran publik tentang CCIT FTUI.",
    bullets: [
      "Memimpin dan mengawasi 20+ anggota tim agar koordinasi dan kolaborasi berjalan efektif.",
      "Melakukan kunjungan promosi ke 20+ sekolah untuk memperkenalkan program CCIT dan meningkatkan kesadaran siswa.",
      "Mengoordinasikan dan mendukung kegiatan promosi sepanjang tahun untuk memperkuat jangkauan ke calon mahasiswa."
    ],
    skills: ["Marketing & Promotion", "School Outreach", "Team Management"],
    photos: [
      { src: "images/ccit-squad-1.jpg", w: 1400, h: 630, alt: "Kunjungan promosi CCIT ke sekolah, foto bersama siswa di kelas", pos: "50% 60%" },
      { src: "images/ccit-squad-2.jpg", w: 840, h: 1120, alt: "Foto bersama peserta kegiatan CCIT Squad dari sudut atas", pos: "50% 30%" }
    ]
  },

  /* ---------- Portofolio event ---------- */
  {
    id: "iesf-ewc", row: "event", mono: "EWC",
    title: "IESF e-Sport World Championship (EWC)", role: "LO Atlet Bandara & Transportasi",
    place: "International e-Sport Federation", period: "11 – 22 Des 2026",
    start: "2026-12-11", end: "2026-12-22",
    description: "Sebagai Liaison Officer atlet di ajang IESF EWC, saya mendampingi dan memfasilitasi mobilitas atlet saat tiba dan berangkat melalui bandara. Saya menjadi penghubung antara atlet, panitia, dan tim transportasi supaya perjalanan tepat waktu dan sesuai jadwal.",
    bullets: [
      "Menyambut dan mendampingi atlet saat kedatangan dan keberangkatan di bandara.",
      "Mengoordinasikan kebutuhan transportasi atlet dengan tim operasional dan pengemudi.",
      "Memastikan jadwal penjemputan dan pengantaran sesuai itinerary.",
      "Menjadi penghubung komunikasi antara atlet dan panitia.",
      "Membantu menangani kebutuhan dan kendala transportasi di lapangan.",
      "Memastikan mobilisasi atlet tertib, aman, dan efisien."
    ],
    skills: ["Liaison & Stakeholder Management", "Transportation Coordination", "Problem Solving", "Time Management", "Operational Coordination"],
    photos: []
  },
  {
    id: "wo-ando-via", row: "event", mono: "WO",
    title: "Wedding Organizer Ando & Via", role: "Multi-Role Event Coordinator",
    place: "ABCDZ Organizer", period: "21 Nov 2026",
    start: "2026-11-21", end: "2026-11-21",
    description: "Dalam tim operasional wedding organizer, saya memegang empat area layanan sekaligus: photobooth, kotak angpau, souvenir, dan usher.",
    bullets: [
      "PIC Photobooth: menyiapkan area dan mengatur kelancaran aktivitas dokumentasi tamu.",
      "PIC Kotak Angpau: mengelola dan menjaga keamanan kotak angpau selama acara.",
      "PIC Souvenir: mengatur kesiapan, ketersediaan, dan pembagian souvenir kepada tamu.",
      "PIC Usher: mengarahkan dan membantu tamu, memberi informasi, serta menjaga alur kedatangan dan penempatan tamu.",
      "Berkoordinasi dengan tim WO dan divisi terkait agar semua tanggung jawab terlaksana.",
      "Menangani kebutuhan operasional dan kendala di lapangan dengan responsif."
    ],
    skills: ["Event Operations Management", "Guest Relations & Hospitality", "Team Coordination", "Communication & Interpersonal Skills", "Multitasking & Time Management"],
    photos: [
      { src: "images/wo-ando-via-1.jpg", w: 582, h: 1280, alt: "Lima anggota tim WO berseragam di taman lokasi pernikahan, salah satunya memegang buku tamu", pos: "50% 55%" },
      { src: "images/wo-ando-via-2.jpg", w: 582, h: 1280, alt: "Dokumentasi tim WO di acara pernikahan Ando dan Via", pos: "50% 55%" }
    ]
  },
  {
    id: "wo-nazwa-ghani", row: "event", mono: "WO",
    title: "Wedding Organizer Nazwa & Ghani", role: "Consumption PIC & Event Runner",
    place: "ABCDZ Organizer", period: "29 Agu 2026",
    start: "2026-08-29", end: "2026-08-29",
    description: "Sebagai PIC Konsumsi, saya menghubungkan kepala katering dengan PIC keluarga supaya seluruh layanan makanan berjalan sesuai rencana. Saya juga merangkap runner untuk kebutuhan teknis dan operasional di lapangan.",
    bullets: [
      "Mengoordinasikan komunikasi antara kepala katering dan PIC keluarga soal kebutuhan dan pelayanan konsumsi.",
      "Memastikan konsumsi siap dan tersedia sesuai kebutuhan acara.",
      "Mengawasi distribusi dan pelayanan konsumsi selama acara.",
      "Menjadi runner untuk kebutuhan operasional dan teknis di lapangan.",
      "Mengoordinasikan perubahan atau kebutuhan mendadak dengan cepat.",
      "Menjaga komunikasi dan koordinasi antaranggota tim."
    ],
    skills: ["Event Operations Management", "Communication & Coordination", "Teamwork & Collaboration", "Problem Solving", "Time Management", "Adaptability"],
    photos: [
      { src: "images/wo-nazwa-ghani-1.jpg", w: 638, h: 426, alt: "Tim wedding organizer berfoto bersama pengantin di depan pelaminan bunga merah muda", pos: "50% 50%" },
      { src: "images/wo-nazwa-ghani-2.jpg", w: 637, h: 425, alt: "Dokumentasi tim di acara pernikahan Nazwa dan Ghani", pos: "50% 50%" }
    ]
  },
  {
    id: "amazing-adventure", row: "event", mono: "AA",
    title: "Amazing Adventure Bee White 2025", role: "Fasilitator",
    place: "Bee White", period: "30 Agu 2025",
    start: "2025-08-30", end: "2025-08-30",
    description: "Program edukatif dan rekreatif dari BeeWhite yang mengajak anak-anak menjelajahi lingkungan kampus Universitas Indonesia sambil belajar. Saya mendampingi dan mengarahkan 10 anak sepanjang kegiatan.",
    bullets: [
      "Mendampingi dan mengawasi 10 anak selama rangkaian kegiatan.",
      "Mengarahkan peserta dalam berbagai aktivitas petualangan dan pembelajaran.",
      "Mendampingi anak-anak mengeksplorasi dan mengenal lingkungan kampus Universitas Indonesia.",
      "Membangun komunikasi interaktif untuk menjaga antusiasme dan partisipasi peserta.",
      "Memastikan keamanan, kenyamanan, dan koordinasi peserta selama kegiatan."
    ],
    skills: ["Leadership & Group Management", "Communication & Interpersonal Skills", "Team Coordination", "Problem Solving", "Adaptability"],
    photos: [
      { src: "images/amazing-adventure-1.jpg", w: 635, h: 477, alt: "Fasilitator dan 10 peserta anak berpose di depan gedung kampus UI", pos: "50% 40%" },
      { src: "images/amazing-adventure-2.jpg", w: 635, h: 477, alt: "Dokumentasi kegiatan Amazing Adventure di kampus UI", pos: "50% 40%" }
    ]
  },

  /* ---------- Pembicara ---------- */
  {
    id: "fajrul-2026", row: "pembicara", mono: "2026",
    title: "Fajrul Karim Student Council Leadership Training", role: "Invited Speaker",
    place: "Fajrul Karim", period: "2026",
    description: "Menyampaikan materi pengembangan kepemimpinan untuk meningkatkan kemampuan kepemimpinan, kerja tim, dan organisasi siswa.",
    bullets: [], skills: ["Leadership", "Public Speaking", "Teamwork"],
    links: [{ label: "Lihat sertifikat", href: "https://drive.google.com/file/d/1CDXvzFZDgoxFvMdsUaJYN_qKxSoDpvW_/view?usp=drive_link" }],
    photos: []
  },
  {
    id: "fajrul-2025", row: "pembicara", mono: "2025",
    title: "Fajrul Karim Student Orientation (MPLS)", role: "Invited Speaker",
    place: "Fajrul Karim", period: "2025",
    description: "Menyampaikan materi motivasi dan edukasi untuk mendorong siswa menghadapi tantangan baru dan terus berkembang.",
    bullets: [], skills: ["Public Speaking", "Motivation", "Education"],
    links: [{ label: "Lihat sertifikat", href: "https://drive.google.com/file/d/1Dn-kudFAW5N1qV24-fcQtPoXD0bCXnQi/view?usp=sharing" }],
    photos: []
  },
  {
    id: "an-nadzir", row: "pembicara", mono: "2024",
    title: "An Nadzir Motivation Training", role: "Invited Speaker",
    place: "An Nadzir", period: "2024",
    description: "Membawakan sesi motivasi untuk menginspirasi peserta dalam pengembangan diri dan peningkatan kualitas diri.",
    bullets: [], skills: ["Public Speaking", "Motivation", "Personal Development"],
    links: [{ label: "Lihat sertifikat", href: "https://drive.google.com/file/d/1T9hdMIs23ogIGdcrZdFHlz6y0rsJfLFr/view?usp=drive_link" }],
    photos: []
  },

  /* ---------- Pendidikan ---------- */
  {
    id: "aeu", row: "pendidikan", mono: "AeU", logo: "images/logo-aeu.png",
    title: "Asia e University", role: "Bachelor of Information Communication and Technology",
    place: "Subang Jaya, Malaysia", period: "Sep 2023 – Sep 2027 (perkiraan)",
    description: "Mahasiswa tingkat akhir dengan IPK 3.49 dari 4.00.",
    bullets: [], skills: [], photos: []
  },
  {
    id: "ui", row: "pendidikan", mono: "UI", logo: "images/logo-ccit.png",
    title: "Universitas Indonesia", role: "Certificate in Information Technology (CCIT FTUI)",
    place: "Depok, Indonesia", period: "Agu 2023 – Nov 2025",
    description: "Program sertifikasi Teknologi Informasi di CCIT FTUI dengan IPK 3.40 dari 4.00.",
    bullets: [], skills: [], photos: []
  },

  /* ---------- Keahlian ---------- */
  {
    id: "soft", row: "keahlian", mono: "SOFT",
    title: "Soft skills", role: "Cara saya bekerja dengan orang lain",
    place: "", period: "",
    description: "",
    bullets: [],
    skills: ["Leadership & Team Management", "Public Speaking & Presentation", "Communication & Interpersonal Skills", "Negotiation & Networking", "Problem Solving", "Teamwork & Collaboration", "Critical Thinking", "Time Management"],
    photos: []
  },
  {
    id: "hard", row: "keahlian", mono: "HARD",
    title: "Hard skills", role: "Keahlian teknis dan profesional",
    place: "", period: "",
    description: "",
    bullets: [],
    skills: ["Public Relations & Stakeholder Management", "Partnership Development", "Strategic Communication", "Event Management", "Digital Marketing & Promotion", "Microsoft Office (Word, Excel, PowerPoint)"],
    photos: []
  }
];
