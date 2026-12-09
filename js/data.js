/**
 * ============================================================================
 * KONFIGURASI PORTOFOLIO — ZACHRIE RIZKI CHANDRA
 * ============================================================================
 * Ubah teks, link, proyek, teknologi, atau pengalaman di file ini kapan saja.
 */

window.PORTFOLIO_DATA = {
  // 1. Informasi Profil Utama
  profile: {
    brand: "ZACHRIE.DEV",
    name: "Zachrie Rizki Chandra",
    role: "Full-Stack & Freelance Web Developer",
    status: "TERSEDIA UNTUK FREELANCE & KOLABORASI",
    location: "Bandung, Indonesia",
    photo: "assets/profile.jpg",
    headlineStart: "Membangun website modern dengan",
    headlineHighlight: "desain bersih & performa tinggi.",
    bio: "Halo! Saya Zachrie, developer dari Bandung yang berfokus merancang dan mengembangkan website bisnis, landing page, dan aplikasi web yang cepat, responsif, serta berkarakter.",
    email: "zachrierizki9@gmail.com",
    playerClass: "FREELANCE DEV",
    level: 25,
    mainStack: "React · Next.js · Node",
    mood: "Ngopi & Ngoding",
    stats: [
      { value: "2025", label: "Aktif Sejak" },
      { value: "4+", label: "Live Demo Web" },
      { value: "99%", label: "Performa Web" }
    ]
  },

  // 2. Kontak & Sosial Media (Instagram, WhatsApp & GitHub)
  socials: [
    {
      name: "Instagram",
      handle: "@zchrrzki",
      url: "https://instagram.com/zchrrzki",
      icon: "instagram"
    },
    {
      name: "WhatsApp",
      handle: "0895422684435",
      url: "https://wa.me/62895422684435",
      icon: "whatsapp"
    },
    {
      name: "GitHub",
      handle: "github.com/ZachrieRizki",
      url: "https://github.com/ZachrieRizki",
      icon: "github"
    }
  ],

  // 3. Daftar Proyek Pilihan (Live Demo Buatan Zachrie di Netlify — tanpa tombol Code)
  // category: "cafe" | "klinik" | "rental" | "web-app"
  projects: [
    {
      id: "senja-coffee-bandung",
      title: "Senja Coffee & Roastery",
      category: "cafe",
      categoryLabel: "CAFE",
      year: "2025",
      image: "assets/projects/senja-coffee.png",
      shortDesc: "Website cafe & specialty coffee roastery di Bandung dengan filter menu, keranjang pesanan otomatis ke WhatsApp, dan reservasi meja.",
      fullDesc: "Dirancang khusus untuk kedai kopi dan roastery modern di Bandung. Pengunjung bisa memfilter menu kopi & pastry, menambahkan pesanan ke slide-over cart, checkout langsung ke WhatsApp admin, serta memesan meja secara online.",
      highlights: [
        "Filter kategori menu interaktif & pencarian rasa real-time",
        "Keranjang belanja (cart drawer) dengan format pesan WhatsApp otomatis",
        "Formulir reservasi meja responsif untuk HP maupun desktop"
      ],
      tech: ["React", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://senja-coffee-zachrie.netlify.app",
      accent: "#ffb84d"
    },
    {
      id: "aura-dental-bandung",
      title: "Aura Dental Studio",
      category: "klinik",
      categoryLabel: "KLINIK",
      year: "2025",
      image: "assets/projects/aura-dental.png",
      shortDesc: "Website klinik gigi & estetika bernuansa tenang dengan kalkulator estimasi biaya perawatan interaktif, jadwal dokter, dan booking kunjungan.",
      fullDesc: "Website profil klinik gigi di Bandung dengan gaya editorial elegan. Dilengkapi fitur unggulan kalkulator simulasi biaya & estimasi durasi perawatan agar calon pasien tahu gambaran biaya sebelum datang.",
      highlights: [
        "Kalkulator estimasi biaya & durasi perawatan secara real-time",
        "Profil tim dokter lengkap dengan jadwal praktik tiap hari",
        "Formulir reservasi jadwal kunjungan yang ringan dan cepat"
      ],
      tech: ["HTML5", "CSS3", "JavaScript"],
      liveUrl: "https://aura-dental-zachrie.netlify.app",
      accent: "#5ce1e6"
    },
    {
      id: "karya-rent-bandung",
      title: "KaryaRent Bandung",
      category: "rental",
      categoryLabel: "RENTAL",
      year: "2025",
      image: "assets/projects/karya-rent.png",
      shortDesc: "Web katalog rental mobil, motor & Hiace di Bandung dengan kalkulator harga live (durasi 1–14 hari & opsi lepas kunci / driver).",
      fullDesc: "Aplikasi web rental kendaraan Bandung yang memudahkan pelanggan membandingkan unit, mengatur durasi sewa lewat slider interaktif, memilih lepas kunci atau driver, lalu langsung booking ke WhatsApp.",
      highlights: [
        "Kalkulator harga otomatis per unit untuk durasi 1–14 hari",
        "Filter cepat berdasarkan jenis kendaraan: Mobil, Motor, dan Hiace",
        "Tombol Booking WA otomatis membawa detail unit, durasi & estimasi harga"
      ],
      tech: ["React", "JavaScript", "Tailwind CSS"],
      liveUrl: "https://karya-rent-zachrie.netlify.app",
      accent: "#34f5c5"
    },
    {
      id: "kasirku-pos",
      title: "KasirKu Mini POS",
      category: "web-app",
      categoryLabel: "WEB APP",
      year: "2026",
      image: "assets/projects/kasirku-pos.png",
      shortDesc: "Aplikasi kasir (Point of Sale) modern untuk cafe & UMKM dengan hitung kembalian otomatis, toggle PPN 11%, dan cetak struk digital.",
      fullDesc: "Sistem kasir web ringan untuk operasional harian UMKM. Mendukung pembayaran Tunai/QRIS/Transfer, pencatatan omzet sesi harian, cetak struk termal dari browser, serta skema database PostgreSQL/Supabase.",
      highlights: [
        "Manajemen pesanan aktif real-time dengan pencarian SKU & kategori",
        "Perhitungan PPN 11% opsional & kembalian tunai otomatis",
        "Preview & cetak struk pembayaran langsung dari browser"
      ],
      tech: ["React", "TypeScript", "Tailwind", "Supabase"],
      liveUrl: "https://kasirku-pos-zachrie.netlify.app",
      accent: "#ff5e7e"
    }
  ],

  // 4. Tech Inventory (1 Card berisi logo-logo teknologi)
  techStack: [
    { id: "html5", name: "HTML5" },
    { id: "css3", name: "CSS3" },
    { id: "javascript", name: "JavaScript" },
    { id: "typescript", name: "TypeScript" },
    { id: "react", name: "React" },
    { id: "nextjs", name: "Next.js" },
    { id: "tailwind", name: "Tailwind" },
    { id: "nodejs", name: "Node.js" },
    { id: "php", name: "PHP" },
    { id: "laravel", name: "Laravel" },
    { id: "postgresql", name: "PostgreSQL" },
    { id: "supabase", name: "Supabase" },
    { id: "figma", name: "Figma" },
    { id: "git", name: "Git" },
    { id: "vercel", name: "Vercel" },
    { id: "netlify", name: "Netlify" }
  ],

  // 5. Pengalaman / Quest Log (Mulai dari 2025, Active Quest: Freelance Developer)
  experience: [
    {
      period: "2025 — SEKARANG",
      role: "Freelance Developer",
      company: "Independen · Bandung",
      badge: "ACTIVE QUEST",
      description: "Membantu bisnis lokal seperti cafe, klinik, jasa rental, dan UMKM membangun website company profile, katalog layanan, serta landing page modern yang responsif dan siap online."
    },
    {
      period: "2025",
      role: "Full-Stack Web Developer",
      company: "Proyek Mandiri & Kolaborasi",
      badge: "COMPLETED",
      description: "Mengembangkan aplikasi web end-to-end mulai dari perancangan antarmuka, integrasi database, hingga deployment gratis & cepat menggunakan Netlify dan Vercel."
    },
    {
      period: "2025",
      role: "Web & UI Developer",
      company: "Eksplorasi Desain & Front-End",
      badge: "COMPLETED",
      description: "Merancang sistem antarmuka modern dengan fokus pada kecepatan muat halaman, tampilan mobile-friendly, dan pengalaman pengguna yang bersih."
    }
  ]
};
