import { Project, TimelineEvent, Skill, CVItem } from './types';

export const PROFILE_IMAGE = '/src/assets/images/profile_portrait_1779433151586.png';
export const HERO_BG_IMAGE = '/src/assets/images/cyberpunk_bg_1779433172355.png';

export const PERSONAL_INFO = {
  name: 'RESA ALFARIZI',
  title: 'Marketing & Sales • Wirausaha Muda • Founder',
  subtitle: 'Marketing & Sales • Wirausaha Muda',
  quote: 'Membangun inovasi teknologi tepat guna dari nol secara mandiri untuk memberdayakan petani desa.',
  bio: 'Pemuda usia 18 tahun dari Garut, Jawa Barat dengan semangat tinggi dalam pemasaran dan kewirausahaan. Berpengalaman langsung dalam penjualan lapangan dan komunikasi pelanggan. Aktif membangun TSG Project — inovasi teknologi pertanian tepat guna untuk petani desa.',
  detailedBio: 'Siap bekerja keras, belajar cepat, dan memberikan kontribusi nyata di setiap posisi yang dipercayakan. Memiliki kemandirian tinggi, merantau ke Bandung di usia 18 tahun secara mandiri tanpa dukungan finansial penuh, serta aktif melatih kemampuan bahasa dan desain secara otodidak.',
  email: 'resaalfarizii0@gmail.com',
  whatsapp: 'https://wa.me/6282118388588', 
  whatsappNumber: '082118388588',
  instagram: 'https://instagram.com/resa.alfarizii',
  tiktok: 'https://tiktok.com/@alvarojourney',
  facebook: 'https://www.facebook.com/search/top?q=R%20Alfarizi',
  facebookName: 'R Alfarizi',
  youtube: 'https://youtube.com/@ResaAlfarizii',
  idlink: 'https://idlink.bio/ResaAlfarizii',
  idlinkName: 'Resa Alfarizii',
  github: 'https://github.com/resaalfarizii',
  githubName: 'Resa Alfarizii',
  twitter: 'https://twitter.com/tree_genesis',
  twitterHandle: '@tree_genesis',
  domisili: 'Bandung, Jawa Barat',
  asal: 'Garut, Jawa Barat',
  lahir: 'Garut, 08 Agustus 2007',
  usia: '18 Tahun',
};

export const STATISTICS = [
  { label: 'TSG Project', value: 'Founder', suffix: 'Bandung' },
  { label: 'Age', value: '18', suffix: 'Years Old' },
  { label: 'Wirausaha', value: 'Aktif', suffix: 'Kreator' },
  { label: 'Kemandirian', value: '100%', suffix: 'Merantau' },
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: '2023',
    title: 'Sekolah Menengah Pertama (SMP) Graduate',
    subtitle: 'SMP — Cikajang, Garut, Jawa Barat',
    description: 'Menyelesaikan kelulusan dari SMP di Cikajang dan mulai merintis ketertarikan tinggi pada dunia desain grafis serta wirausaha mandiri.',
    tags: ['Lulus 2023', 'Desain Grafis', 'Eksplorasi Wirausaha'],
  },
  {
    year: '2024',
    title: 'Content Creator & Freelance Designer Initiation',
    subtitle: 'Proyek Perdana & Desain Branding',
    description: 'Mulai merancang identitas visual, digital branding untuk klien, meluncurkan konten edukatif teknologi pertanian, serta membangun jaringan awal dengan audiens organik di Twitter/X.',
    tags: ['Freelance Designer', 'Creative Creator', 'X Community Builder', '@tree_genesis'],
  },
  {
    year: '2025',
    title: 'TSG Project — Founder & Product Builder',
    subtitle: 'Inovasi Pertanian & Teknologi Tepat Guna',
    description: 'Menginisiasi TSG Project secara mandiri di Bandung. Merancang desain purwarupa alat pertanian presisi (alat penyiang rumput) untuk membantu efisiensi para petani dataran tinggi di Garut.',
    tags: ['TSG Project', 'Product Builder', 'Riset Petani', 'Alat Presisi'],
  },
  {
    year: '2026',
    title: 'Akademis & Ekspansi Profesional',
    subtitle: 'SMA Negeri — Cikajang, Garut (Aktif)',
    description: 'Melanjutkan sekolah aktif (kelas akhir SMA) sembari aktif mengelola jasa branding mandiri secara profesional, memperluas kemitraan pertanian, dan memperdalam personal branding digital.',
    tags: ['SMA Negeri Cikajang', 'Active Education', 'Professional Portfolio', 'Global Focus'],
  },
];

export const SKILLS: Skill[] = [
  {
    name: 'Kewirausahaan',
    percentage: 93,
    category: 'Startup & Branding',
    color: 'from-amber-400 to-orange-500',
    icon: 'Rocket',
    details: [
      'Inisiator TSG Project (Pertanian Inovatif)',
      'Kemandirian finansial dan operasional penuh',
      'Riset langsung ke pasar pedesaan Indonesia',
      'Insting bisnis & pengembangan ide dari nol'
    ],
  },
  {
    name: 'Marketing & Sales',
    percentage: 90,
    category: 'Startup & Branding',
    color: 'from-cyan-400 to-blue-500',
    icon: 'Radio',
    details: [
      'Pengalaman langsung penjualan lapangan (Direct Sales)',
      'Hubungan komunikasi & negosiasi pelanggan yang kuat',
      'Storytelling personal brand & konversi media',
      'Riset segmentasi audiens Gen Z & umum'
    ],
  },
  {
    name: 'Komunikasi',
    percentage: 88,
    category: 'Content Creation',
    color: 'from-pink-500 to-rose-600',
    icon: 'Tv',
    details: [
      'Public relations & komunikasi kolaborasi',
      'Penyuluhan dan wawancara interaktif dengan petani',
      'Penjalinan relasi kemitraan bisnis mandiri',
      'Menulis deskripsi informatif berdaya dampak'
    ],
  },
  {
    name: 'Problem Solving',
    percentage: 85,
    category: 'Coding & Tech',
    color: 'from-violet-500 to-fuchsia-600',
    icon: 'Brain',
    details: [
      'Inovator Alat Pertanian Tepat Guna',
      'Penyelesaian problem lapangan secara mandiri',
      'Adaptasi mandiri tanpa sokongan modal luar',
      'Analisis logistik & efisiensi operasional tani'
    ],
  },
  {
    name: 'Media Sosial',
    percentage: 82,
    category: 'Content Creation',
    color: 'from-emerald-400 to-teal-500',
    icon: 'Tv',
    details: [
      'Pengembangan konten organik di @tree_genesis',
      'Optimasi performa & algoritma konten modern',
      'Produksi edukasi agrikultur & kewirausahaan',
      'Desain konten post interaktif di Twitter/IG/TikTok'
    ],
  },
  {
    name: 'Desain Grafis',
    percentage: 75,
    category: 'Design & Creativity',
    color: 'from-purple-500 to-indigo-600',
    icon: 'Figma',
    details: [
      'Desain identitas visual/branding produk klien',
      'Pembuatan logo, poster, serta materi promosi digital',
      'Penguasaan materi grafis hulu-ke-hilir untuk mikro-bisnis',
      'Penyusunan desain kemasan & infografis interaktif'
    ],
  },
];

export const LANGUAGES = [
  { name: 'Bahasa Indonesia', level: 5, label: 'Native / Utama' },
  { name: 'Bahasa Sunda', level: 5, label: 'Native / Daerah' },
  { name: 'Bahasa Inggris', level: 3, label: 'Konversasional (Otodidak)' },
  { name: 'Bahasa Jepang', level: 2, label: 'Dasar (Otodidak)' },
];

export const CHARACTERS = [
  'Pekerja Keras',
  'Cepat Belajar',
  'Kreatif & Inovatif',
  'Konsisten',
  'Jujur & Amanah',
  'Adaptif & Mandiri'
];

export const INFORMASI_TAMBAHAN = [
  'Bersedia bekerja penuh waktu, paruh waktu, maupun kontrak jangka pendek',
  'Bersedia ditempatkan di seluruh wilayah Bandung, Garut, dan sekitarnya',
  'Memiliki kemampuan adaptasi tinggi dan cepat menyesuaikan diri di lingkungan baru',
  'Aktif mengeksplorasi media sosial untuk menyebarkan konten agrikultur berdaya guna'
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-tsg',
    title: 'TSG Project (Inisiatif Agrikultur)',
    category: 'Agricultural Tech',
    description: 'Proyek pembangun inovasi teknologi pertanian terintegrasi untuk memberdayakan kesejahteraan petani dataran tinggi di Garut.',
    longDescription: 'TSG Project adalah inisiatif mandiri untuk mencocokkan teknologi tepat guna dengan kebutuhan riil petani lokal di Garut. Proyek ini memadukan riset lapangan langsung, perancangan alat pertanian hemat biaya, dan edukasi agrikultur di media sosial.',
    image: 'https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?auto=format&fit=crop&q=80&w=800',
    tags: ['Teknologi Pertanian', 'Pemberdayaan Desa', 'Riset Pasar Mandiri', 'Sosial Kampanye'],
    demoUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 'proj-weeder',
    title: 'Alat Pertanian Presisi (Precision Weeder)',
    category: 'Agricultural Tech',
    description: 'Purwarupa mekanis alat penyiang rumput efisien untuk mempercepat proses perawatan kebun tanpa membahayakan akar tanaman utama.',
    longDescription: 'Merancang inovasi mekanis sederhana namun presisi tinggi untuk menyiangi tanaman liar yang mengganggu produktivitas petani sayur di daerah Cikajang. Dirancang menggunakan prinsip ergonomis yang ramah dana bagi petani rakyat.',
    image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=800',
    tags: ['Desain Mekanis', 'Purwarupa Tepat Guna', 'Efisiensi Waktu Tani', 'Agri Inovasi'],
    demoUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 'proj-freelance-branding',
    title: 'Desain Branding & Media Mandiri',
    category: 'Creative Designs',
    description: 'Rancangan identitas visual, logo, dan materi promosi digital berkualitas profesional untuk klien mikro dan menengah.',
    longDescription: 'Menawarkan jasa desain grafis modern dengan berfokus pada kemandirian alur dari riset tren visual, pengerjaan wireframe/mockup, hingga produk akhir siap publikasi. Berhasil mendesain materi visual pemasaran yang menaikkan traffic bisnis klien.',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800',
    tags: ['Identitas Visual', 'Logo Kreatif', 'Materi Pemasaran', 'Desain Promosi'],
    demoUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 'proj-content-creator',
    title: 'Edukasi Teknologi & Agrikultur Hub',
    category: 'Content Creation',
    description: 'Sistem pembuatan konten visual dan tulisan edukatif tentang agrikultur serta kewirausahaan berjejaring di @tree_genesis.',
    longDescription: 'Membuat konten edukasi visual interaktif di Twitter/X dan Instagram untuk mengajak pemuda mengenal prospek agrikultur berkelanjutan serta mempromosikan TSG Project untuk memikat ribuan audiens organik di media sosial.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800',
    tags: ['Strategi Konten', 'Twitter/X Tech', '@tree_genesis', 'Organic Community'],
    demoUrl: '#',
    githubUrl: '#',
    featured: true,
  },
];

export const CV_DATA: CVItem[] = [
  {
    id: 'cv-exp-1',
    type: 'experience',
    period: '2025 - Sekarang',
    title: 'Founder & Product Builder',
    institution: 'TSG Project — Bandung (Mandiri)',
    description: 'Mengkonseptualisasikan dari awal inisiatif pemberdayaan teknologi pertanian tepat guna bagi pegiat tani dataran tinggi Garut.',
    bullets: [
      'Merancang purwarupa alat pertanian presisi (penyiang rumput) untuk efisiensi biaya merawat lahan.',
      'Melaksanakan riset komparatif pasar lapangan langsung di Garut dan Bandung.',
      'Membangun eksposur digital personal brand di jejaring Twitter/HF (@tree_genesis).'
    ],
  },
  {
    id: 'cv-exp-2',
    type: 'experience',
    period: '2024 - Sekarang',
    title: 'Freelance Designer',
    institution: 'Desain Branding & Produk — Mandiri',
    description: 'Menyediakan kemitraan jasa desain visual berkualitas profesional untuk mendukung performa digital pelaku usaha menengah.',
    bullets: [
      'Merancang logo kreatif, identitas visual, serta poster komersial yang responsif bagi target audiens.',
      'Mengelola relasi dan komunikasi secara aktif dengan klien dari penetapan visi desain hingga pengiriman file siap cetak.',
      'Menerapkan konsep desain minimalis dan fungsional berdaya saing global.'
    ],
  },
  {
    id: 'cv-exp-3',
    type: 'experience',
    period: '2024 - Sekarang',
    title: 'Content Creator & Edukasi Teknologi',
    institution: 'Proyek Pribadi — TSG Project',
    description: 'Menumbuhkan pemahaman literasi modern dengan mempublikasikan konten teknologi, agrikultur, dan pola wirausaha untuk anak muda.',
    bullets: [
      'Memproduksi video visual serta untaian tulisan instruktif yang informatif dan memiliki engagement tinggi.',
      'Membina interaksi komunitas di ranah Twitter/X (@tree_genesis) secara rutin dan organik.',
      'Menggunakan taktik audio visual interaktif demi memaksimalkan kepuasan pemirsa.'
    ],
  },
  {
    id: 'cv-edu-1',
    type: 'education',
    period: '2024 - 2026 (Aktif)',
    title: 'Sekolah Menengah Atas (SMA)',
    institution: 'SMA Negeri — Cikajang, Garut, Jawa Barat',
    description: 'Menempuh pendidikan tingkat menengah atas sembari gigih mengembangkan portofolio bisnis dan merantau mandiri.',
    bullets: [
      'Estimasi kelulusan tahun 2026.',
      'Aktif belajar sambil bekerja paruh waktu mandiri di Bandung untuk menopang kehidupan sendiri tanpa beban finansial keluarga.'
    ],
  },
  {
    id: 'cv-edu-2',
    type: 'education',
    period: 'Lulus 2023',
    title: 'Sekolah Menengah Pertama (SMP)',
    institution: 'SMP — Cikajang, Garut, Jawa Barat',
    description: 'Menamatkan jenjang wajib belajar menengah pertama secara memuaskan di wilayah Cikajang Garut.',
    bullets: [
      'Lulus memuaskan pada tahun 2023.'
    ],
  }
];
