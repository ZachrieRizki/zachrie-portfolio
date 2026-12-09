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
      { value: "5+", label: "Proyek Pilihan" },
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

  // 3. Daftar Proyek Pilihan (Cafe, Klinik, Rental di Indonesia — tanpa tombol Code)
  // category: "cafe" | "klinik" | "rental"
  projects: [
    {
      id: "fugol-coffee",
      title: "Fugol Coffee Roasters",
      category: "cafe",
      categoryLabel: "CAFE",
      year: "2025",
      image: "assets/projects/fugol-coffee.png",
      shortDesc: "Website e-commerce dan katalog specialty coffee roastery lokal asal Bandung dengan tampilan katalog produk yang berani.",
      fullDesc: "Website showcase & katalog belanja untuk kedai dan roastery kopi lokal asal Bandung. Menampilkan kategori Filter Roast, Espresso Roast, menu dine-in, serta integrasi pemesanan langsung melalui WhatsApp.",
      highlights: [
        "Katalog produk biji kopi single origin & filter roast yang mudah dijelajahi",
        "Navigasi ringan dengan dukungan pilihan bahasa dan pencarian produk",
        "Akses cepat konsultasi & pemesanan melalui tombol WhatsApp"
      ],
      tech: ["Web Design", "E-Commerce", "Responsive UI"],
      liveUrl: "https://fugolcoffeeroasters.com/",
      accent: "#ffb84d"
    },
    {
      id: "flo-coffee",
      title: "Flo. Coffee Roastery",
      category: "cafe",
      categoryLabel: "CAFE",
      year: "2025",
      image: "assets/projects/flo-coffee.png",
      shortDesc: "Website kedai kopi & roastery bergaya editorial minimalis dengan tipografi bersih dan alur belanja biji kopi yang intuitif.",
      fullDesc: "Website resmi kedai kopi dan roastery lokal di Pakualaman, Yogyakarta. Mengusung desain editorial minimalis yang fokus pada storytelling biji kopi, panduan seduh, wholesale, dan layanan delivery.",
      highlights: [
        "Desain minimalis modern dengan hierarki tipografi yang nyaman dibaca",
        "Pemilihan produk berdasarkan metode seduh (espresso, filter, harian)",
        "Tampilan ringan dan rapi di layar desktop maupun smartphone"
      ],
      tech: ["Landing Page", "UI/UX", "Storefront"],
      liveUrl: "https://flocoffee.id/",
      accent: "#34f5c5"
    },
    {
      id: "icare-dental",
      title: "i-CARE Dental Aesthetic",
      category: "klinik",
      categoryLabel: "KLINIK",
      year: "2025",
      image: "assets/projects/icare-dental.png",
      shortDesc: "Website klinik gigi estetika di Bandung dengan nuansa elegan, informasi dokter, daftar perawatan, dan reservasi cepat.",
      fullDesc: "Website profil dan layanan untuk klinik perawatan gigi estetika di Bandung. Memadukan tata letak editorial elegan, ulasan pasien, galeri hasil perawatan, dan alur kontak konsultasi yang praktis.",
      highlights: [
        "Presentasi layanan veneer, clear aligner, dan profil dokter yang jelas",
        "Menampilkan testimoni pasien & galeri klinik untuk membangun kepercayaan",
        "Dukungan multibahasa dan tombol reservasi yang selalu mudah diakses"
      ],
      tech: ["Company Profile", "Booking CTA", "UI/UX"],
      liveUrl: "https://icaredental.co.id/en",
      accent: "#ff5e7e"
    },
    {
      id: "molars-dental",
      title: "Molars Dental Aesthetics",
      category: "klinik",
      categoryLabel: "KLINIK",
      year: "2025",
      image: "assets/projects/molars-dental.png",
      shortDesc: "Website klinik gigi keluarga & estetika asal Bandung yang ramah pengunjung dengan tombol konsultasi gratis langsung.",
      fullDesc: "Portal informasi layanan kesehatan gigi di Bandung yang dirancang dengan warna segar dan menenangkan agar calon pasien nyaman melihat daftar perawatan, promo, profil dokter, serta langsung berkonsultasi.",
      highlights: [
        "Hero section ramah dengan ajakan konsultasi gratis yang langsung menonjol",
        "Informasi layanan perawatan, artikel kesehatan gigi, dan jadwal dokter",
        "Terhubung langsung ke WhatsApp admin klinik untuk pendaftaran cepat"
      ],
      tech: ["Healthcare Web", "Responsive UI", "SEO"],
      liveUrl: "https://molars.id/",
      accent: "#5ce1e6"
    },
    {
      id: "view-sewa",
      title: "View Sewa Kamera & Gear",
      category: "rental",
      categoryLabel: "RENTAL",
      year: "2026",
      image: "assets/projects/view-sewa.png",
      shortDesc: "Website katalog rental kamera, lensa, dan perlengkapan foto/video dengan tampilan modern dan pencarian unit yang ringkas.",
      fullDesc: "Platform katalog online untuk layanan penyewaan kamera mirrorless, lensa, dan aksesoris kreatif di beberapa kota Indonesia termasuk Bandung. Memudahkan penyewa mengecek katalog unit dan menghubungi admin.",
      highlights: [
        "Tampilan split-hero modern yang langsung menonjolkan katalog gear",
        "Struktur navigasi ringkas: Home, Catalog, Contact, dan lokasi cabang",
        "Alur konsultasi rekomendasi unit yang cepat untuk pemula maupun pro"
      ],
      tech: ["Web Catalog", "Modern UI", "Fast Load"],
      liveUrl: "https://viewsewa.id/",
      accent: "#34f5c5"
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
