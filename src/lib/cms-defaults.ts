import {
  aboutContent,
  agenda,
  footerContent,
  navItems,
  news,
  partners,
} from "@/data/site-content";
import type { CmsDataMap } from "@/lib/cms-schema";

const categoryMap: Record<string, string> = {
  "PT Timah Tbk": "BUMN & Industri",
  "PT Pindad": "BUMN & Industri",
  Pelindo: "BUMN & Industri",
  Tripatra: "BUMN & Industri",
  "Cirebon Power": "BUMN & Industri",
  "PT DQC": "BUMN & Industri",
  "Green Corridor Group": "BUMN & Industri",
  Nginovasi: "BUMN & Industri",
  "PT Jaya Konstruksi": "BUMN & Industri",
  "Universitas Bangka Belitung": "Perguruan Tinggi",
  "Polman Babel": "Perguruan Tinggi",
  "Karya Teknologi Abadi": "Asosiasi & Rekanan",
};

const shortCategoryMap: Record<string, string> = {
  "BUMN & Industri": "Industri",
  "Perguruan Tinggi": "Akademisi",
  "Asosiasi & Rekanan": "Rekanan",
};

const logoDims: Record<string, { w: number; h: number }> = {
  "PT Pindad": { w: 112, h: 83 },
  "Karya Teknologi Abadi": { w: 225, h: 221 },
  "Universitas Bangka Belitung": { w: 176, h: 200 },
  Tripatra: { w: 293, h: 180 },
  "PT Timah Tbk": { w: 434, h: 116 },
  "PT Jaya Konstruksi": { w: 273, h: 91 },
  Pelindo: { w: 380, h: 110 },
  "Cirebon Power": { w: 306, h: 142 },
  "Green Corridor Group": { w: 198, h: 208 },
  Nginovasi: { w: 418, h: 115 },
  "PT DQC": { w: 215, h: 215 },
  "Polman Babel": { w: 200, h: 60 },
};

export const cmsDefaults: CmsDataMap = {
  site: {
    brandName: "PII Pangkalpinang",
    brandFullName: "Persatuan Insinyur Indonesia",
    branchSubtitle: "Cabang Kota · 2024–2027",
    branchPeriodLabel: "Cabang Kota Pangkalpinang",
    logoUrl: "/logo-pii-black.png",
    ogImageUrl: "/og-image.png",
    siteUrl: "https://piipkp.or.id",
    seoTitle: "PII Cabang Pangkalpinang — Persatuan Insinyur Indonesia",
    seoTitleTemplate: "%s | PII Pangkalpinang",
    seoDescription:
      "Portal resmi Persatuan Insinyur Indonesia (PII) Cabang Kota Pangkalpinang: panduan sertifikasi IPP/IPM/IPU, registrasi STRI, warta keteknikan, agenda PKB/SKPK, dan repositori hukum keinsinyuran.",
    seoKeywords: [
      "PII Pangkalpinang",
      "Persatuan Insinyur Indonesia",
      "Insinyur Bangka Belitung",
      "Program Profesi Insinyur",
      "Sertifikasi Insinyur",
      "STRI",
      "FAIP",
      "Agenda PII",
    ],
    footerDescription:
      "Organisasi profesi keinsinyuran resmi di Ibukota Provinsi Kepulauan Bangka Belitung berlandaskan UU No. 11 Tahun 2014 dan PP No. 25 Tahun 2019.",
    addressLabel: footerContent.addressLabel,
    address: footerContent.address,
    coordinates: "02°08'S · 106°07'E · Kota Pangkalpinang",
    phone: footerContent.phone,
    whatsappDigits: "6281806701775",
    email: footerContent.email,
    copyrightText:
      "© 2024–2027 Persatuan Insinyur Indonesia Cabang Kota Pangkalpinang. Hak cipta dilindungi.",
    portalLabel: "Portal Resmi · piipkp.or.id",
    channelsHeading: "Kanal Resmi",
    channelsDescription:
      "Pantau jadwal seminar SKPK, kabar koordinasi regional Sumatera III, dan rilis resmi cabang melalui kanal media sosial terverifikasi.",
    skipToContentLabel: "Lewati ke konten utama",
  },

  navigation: {
    items: navItems,
    headerCtaLabel: "Daftar PII",
    headerCtaHref: "https://updmember.pii.or.id/auth/register",
    mobileSecondaryLabel: "Portal SIMPoRE / FAIP",
    mobileSecondaryHref: "https://simpore.pii.or.id/",
    sitemapHeading: "Peta Situs",
    sitemapLinks: [
      { label: "Beranda", href: "/" },
      { label: "Sejarah PII", href: "/tentang/sejarah" },
      { label: "Visi & Misi", href: "/tentang/visi-misi" },
      { label: "Struktur Pengurus", href: "/tentang/struktur" },
      { label: "Warta Keteknikan", href: "/#berita" },
      { label: "Agenda SKPK", href: "/#agenda" },
      { label: "Arsip Dokumen", href: "/#dokumen" },
    ],
    portalHeading: "Portal Nasional",
    portalLinks: [
      { label: "UPD Member / KTA", href: "https://updmember.pii.or.id/auth/register" },
      { label: "SIMPoRE / FAIP", href: "https://simpore.pii.or.id/" },
      { label: "Registrasi STRI", href: "https://registrasi.pii.or.id/layanan/sertifikasi" },
      { label: "Layanan Advokasi", href: "https://www.pii.or.id/layanan/advokasi" },
      { label: "Hubungi WhatsApp", href: "https://wa.me/6281806701775" },
    ],
    socials: footerContent.socials.map((s) => ({
      name: s.name as "Facebook" | "Instagram" | "X" | "LinkedIn" | "YouTube",
      href: s.href,
    })),
    hashtags: footerContent.hashtags,
  },

  hero: {
    orgLabel: "PERSATUAN INSINYUR INDONESIA",
    branchLabel: "CABANG PANGKALPINANG · 2024–2027",
    headline: "Registrasi, Sertifikasi, dan Praktik Insinyur di Pangkalpinang.",
    description:
      "Cabang resmi Persatuan Insinyur Indonesia berdasarkan UU No. 11 Tahun 2014. Melayani pendaftaran anggota, pendampingan sertifikasi IPP/IPM/IPU, pengurusan STRI, dan kegiatan PKB di Kota Pangkalpinang.",
    primaryCtaLabel: "Daftar Anggota / Perpanjang KTA",
    primaryCtaHref: "https://updmember.pii.or.id/auth/register",
    secondaryCtaLabel: "Simulasi FAIP",
    secondaryCtaHref: "/#layanan",
    pathwayLabel: "Pilih Jalur Profesi",
    characterImageUrl: "/images/engineer-pangkalpinang.webp",
    characterAlt:
      "Karakter 3D Insinyur Sipil PII Cabang Pangkalpinang memegang blueprint jembatan rangka",
    pathways: [
      {
        id: "graduate",
        shortLabel: "PPI / RPL",
        role: "S.T. / S.Tr.T",
        title: "Program Profesi Insinyur (PPI)",
        subtitle:
          "Jalur perolehan gelar profesi resmi Insinyur (Ir.) melalui kuliah reguler atau Rekognisi Pembelajaran Lampau (RPL).",
        actionText: "Panduan PPI & RPL",
        actionHref: "https://registrasi.pii.or.id/layanan/sertifikasi",
        badge: "24 SKS",
        elevationLabel: "TAHAP 01 · PPI / RPL",
        azimuthLabel: "02°08'S 106°07'E",
        datumLabel: "24 SKS PROFESI",
      },
      {
        id: "practitioner",
        shortLabel: "IPP / IPM",
        role: "Praktisi ≥ 3 Thn",
        title: "Sertifikasi Insinyur Profesional",
        subtitle:
          "Penilaian kompetensi Insinyur Profesional Pratama (IPP) dan Madya (IPM) melalui portofolio FAIP resmi.",
        actionText: "Mulai Pengisian FAIP",
        actionHref: "https://simpore.pii.or.id/",
        badge: "FAIP 600–1200",
        elevationLabel: "TAHAP 02 · IPP / IPM",
        azimuthLabel: "02°08'S 106°07'E",
        datumLabel: "FAIP 600–1200",
      },
      {
        id: "consultant",
        shortLabel: "IPU / STRI",
        role: "Utama ≥ 15 Thn",
        title: "Insinyur Utama & Legalitas STRI",
        subtitle:
          "Otoritas hukum penandatanganan dokumen teknis negara melalui Surat Tanda Registrasi Insinyur (STRI).",
        actionText: "Verifikasi STRI",
        actionHref: "https://updmember.pii.or.id/",
        badge: "UU 11/2014",
        elevationLabel: "TAHAP 03 · IPU / STRI",
        azimuthLabel: "02°08'S 106°07'E",
        datumLabel: "FAIP ≥ 3000",
      },
    ],
    metrics: [
      { count: 380, suffix: "+", label: "Insinyur Terdata Cabang" },
      { count: 14, suffix: "", label: "Badan Kejuruan Aktif" },
      { count: 100, suffix: "%", label: "Mandat UU No. 11/2014" },
      { count: 4, suffix: "", label: "Bidang Program Kerja" },
    ],
  },

  services: {
    heading: "Jenjang Sertifikasi & Simulasi FAIP",
    subheading: "Alur pengakuan kompetensi profesi sesuai mandat UU No. 11 Tahun 2014.",
    description:
      "Pilih jenjang sertifikasi di bawah untuk mengukur kesiapan portofolio secara mandiri, membandingkan ambang skor FAIP, serta mengunduh daftar berkas verifikasi cabang.",
    legalBasisLabel: "UU 11/2014",
    checklistHeading: "Simulasi Kesiapan Berkas Mandiri",
    checklistCompleteMessage:
      "Persyaratan dasar telah terpenuhi. Ajukan berkas Anda ke portal resmi atau konsultasikan portofolio bersama Sekretariat Cabang.",
    documentsHeading: "Dokumen Portofolio Utama",
    chartHeading: "Ambang Skor FAIP Minimum per Jenjang",
    whatsappCtaLabel: "Konsultasi via WhatsApp Cabang",
    tracks: [
      {
        id: "ipp",
        code: "IPP",
        tabLabel: "Pratama",
        title: "Insinyur Profesional Pratama",
        badge: "Karier Pratama",
        minExp: "Pengalaman ≥ 3 Tahun",
        credits: "Skor FAIP min. 600",
        description:
          "Jenjang kualifikasi awal bagi sarjana teknik atau terapan yang telah bekerja mandiri dalam bidang keinsinyuran selama minimal 3 tahun berturut-turut.",
        targetAudience:
          "Site Engineer, Junior Design Engineer, QC Inspector, dan Field Supervisor proyek kepulauan.",
        criteria: [
          "Ijazah S.T. / S.Tr.T terakreditasi BAN-PT atau gelar Insinyur (Ir.)",
          "KTA PII aktif masa berlaku berjalan",
          "Portofolio minimum 2 proyek rekayasa selesai atau berjalan",
          "Dokumentasi Continuing Professional Development (CPD) dasar",
        ],
        documents: [
          "Formulir Aplikasi Insinyur Profesional (FAIP)",
          "Salinan Legalisir Ijazah & Transkrip",
          "Surat Keterangan Pengalaman Kerja",
          "Sertifikat Pelatihan Keteknikan / SKK",
        ],
        majelisDuration: "3–5 Minggu",
        ctaText: "Akses Formulir FAIP",
        ctaUrl: "https://simpore.pii.or.id/",
      },
      {
        id: "ipm",
        code: "IPM",
        tabLabel: "Madya",
        title: "Insinyur Profesional Madya",
        badge: "Karier Madya",
        minExp: "Pengalaman ≥ 8 Tahun",
        credits: "Skor FAIP min. 1.200",
        description:
          "Kualifikasi bagi insinyur yang telah memimpin proyek rekayasa keteknikan, memikul tanggung jawab manajerial, dan membimbing tim teknis lapangan.",
        targetAudience:
          "Project Manager, Lead Engineer, Konsultan Perencana, Kepala Divisi Engineering & Pabrik.",
        criteria: [
          "Telah berstatus IPP minimal 3 tahun atau pengalaman profesional ≥ 8 tahun",
          "Memimpin minimal 1 studi kelayakan atau perancangan rekayasa kompleks",
          "Kontribusi inovasi teknologi atau optimasi proses industri",
          "Pemenuhan minimal 50 jam SKPK / CPD dalam 3 tahun terakhir",
        ],
        documents: [
          "FAIP Lengkap beserta lampiran kalkulasi teknis",
          "Laporan Portofolio Proyek Utama & Bukti Tanda Tangan",
          "Rekomendasi 2 Insinyur IPM/IPU Sejenis",
          "KTA PII aktif & Bebas Pelanggaran Etika Profesi",
        ],
        majelisDuration: "4–6 Minggu",
        ctaText: "Panduan Penilaian IPM",
        ctaUrl: "https://registrasi.pii.or.id/layanan/sertifikasi",
      },
      {
        id: "ipu",
        code: "IPU",
        tabLabel: "Utama",
        title: "Insinyur Profesional Utama",
        badge: "Otoritas Tertinggi",
        minExp: "Pengalaman ≥ 15 Tahun",
        credits: "Skor FAIP min. 3.000",
        description:
          "Jenjang kompetensi tertinggi nasional bagi insinyur berpengalaman yang menghasilkan kebijakan teknis, paten, atau perancangan fasilitas penting.",
        targetAudience:
          "Direktur Teknik, Principal Consultant, Ahli Utama Instansi, Penilai Kegagalan Bangunan.",
        criteria: [
          "Telah berstatus IPM minimal 4 tahun atau rekam jejak kepakaran ≥ 15 tahun",
          "Karya teknik diakui secara luas (paten, fasilitas vital, atau regulasi teknis)",
          "Aktif sebagai pengajar, pembicara seminar, atau mentor profesi",
          "Lolos wawancara pleno Dewan Majelis Penilai Nasional",
        ],
        documents: [
          "FAIP Tingkat Lanjut beserta ringkasan hasil proyek",
          "Koleksi Laporan Rekayasa Kunci & Bukti Kepemilikan",
          "Rekomendasi tertulis 3 Insinyur IPU",
          "Makalah Orasi Keinsinyuran",
        ],
        majelisDuration: "6–8 Minggu",
        ctaText: "Mulai Jalur IPU",
        ctaUrl: "https://simpore.pii.or.id/",
      },
      {
        id: "stri",
        code: "STRI",
        tabLabel: "Registrasi Legal",
        title: "Surat Tanda Registrasi Insinyur",
        badge: "Mandat UU 11/2014",
        minExp: "Wajib Praktik Legal",
        credits: "Masa Berlaku 5 Tahun",
        description:
          "Izin resmi negara untuk menjalankan praktik keinsinyuran dan menandatangani dokumen teknis formal (DED, AMDAL, kajian tambang, perizinan PBG).",
        targetAudience:
          "Seluruh insinyur penanggung jawab teknis proyek, konsultan bersertifikasi, dan pengawas K3.",
        criteria: [
          "Memiliki Sertifikat Insinyur Profesional (IPP / IPM / IPU) aktif",
          "Memiliki gelar akademik Insinyur (Ir.) dari kampus terakreditasi",
          "KTA PII aktif masa berlaku berjalan",
          "Pakta integritas Kode Etik Catur Karsa Sapta Dharma",
        ],
        documents: [
          "Salinan Sertifikat Insinyur Profesional",
          "Salinan Ijazah Program Profesi Insinyur (PPI)",
          "Pasfoto formal latar belakang merah",
          "Bukti bayar PNBP registrasi STRI resmi",
        ],
        majelisDuration: "2–3 Minggu",
        ctaText: "Penerbitan STRI",
        ctaUrl: "https://updmember.pii.or.id/",
      },
      {
        id: "ppi",
        code: "PPI",
        tabLabel: "Profesi / RPL",
        title: "Program Profesi Insinyur / RPL",
        badge: "Pendidikan Profesi",
        minExp: "S.T. / S.Tr.T",
        credits: "24 SKS",
        description:
          "Program pendidikan profesi untuk menyematkan gelar resmi Insinyur (Ir.) melalui kuliah reguler atau Rekognisi Pembelajaran Lampau (RPL).",
        targetAudience:
          "Sarjana Teknik fresh graduate maupun praktisi berpengalaman yang belum bergelar profesi Ir.",
        criteria: [
          "Lulusan Sarjana Teknik (S.T.) atau Sarjana Terapan Teknik (S.Tr.T)",
          "Jalur RPL: Pengalaman kerja teknik minimal 4 tahun berturut-turut",
          "Menyusun portofolio rekayasa sesuai rubrik 24 SKS kampus mitra",
          "Terdaftar sebagai anggota muda PII",
        ],
        documents: [
          "Ijazah & Transkrip Akademik S1/D4 Teknik",
          "Portofolio RPL (Laporan Proyek, Desain, SOP)",
          "Surat Rekomendasi Pimpinan Tempat Bekerja",
          "Surat Keterangan Sehat & Berkelakuan Baik",
        ],
        majelisDuration: "1–2 Semester",
        ctaText: "Mitra Kampus PPI",
        ctaUrl: "https://registrasi.pii.or.id/layanan/sertifikasi",
      },
    ],
    faipBenchmarks: [
      { jenjang: "IPP", label: "Pratama (IPP)", skorFaip: 600, pengalaman: 3, skpk: 0 },
      { jenjang: "IPM", label: "Madya (IPM)", skorFaip: 1200, pengalaman: 8, skpk: 50 },
      { jenjang: "IPU", label: "Utama (IPU)", skorFaip: 3000, pengalaman: 15, skpk: 100 },
    ],
    supportPillars: [
      {
        title: "Verifikasi Dokumen Cabang",
        body: "Sekretariat Pangkalpinang meninjau kelengkapan berkas FAIP dan SKK sebelum pengajuan ke sistem nasional untuk mengurangi revisi.",
      },
      {
        title: "Klinik Penulisan FAIP",
        body: "Pendampingan penyusunan narasi portofolio rekayasa Bangka Belitung bersama insinyur senior IPM/IPU sesuai rubrik baku PII.",
      },
      {
        title: "Advokasi & Perlindungan Profesi",
        body: "Koordinasi perlindungan hukum dan etika keinsinyuran bagi pemegang STRI aktif melalui Dewan Kehormatan dan tim advokasi pusat.",
      },
    ],
  },

  programs: {
    heading: "Program Kerja Cabang 2024–2027",
    subheading: "Empat bidang kerja Pengurus Cabang PII Kota Pangkalpinang.",
    description:
      "Berdasarkan UU No. 11 Tahun 2014, cabang berfokus pada kajian teknis kota, keandalan bangunan, registrasi STRI, dan kegiatan PKB.",
    secretariatCtaLabel: "Kontak Sekretariat",
    items: [
      {
        id: "tata-ruang-drainase",
        category: "Tata Ruang & Drainase",
        title: "Masterplan Drainase & Mitigasi Banjir Perkotaan",
        lead: "Pengurus Cabang PII bekerja sama dengan Pemerintah Kota Pangkalpinang dalam penataan drainase perkotaan memakai pendekatan zero run-off untuk menekan risiko genangan air.",
        focusArea: "Fokus Kerja",
        focusDetail: "Kerja Sama Pemkot Pangkalpinang",
        subFocus: "Bidang Tata Ruang & Kawasan",
        disciplines: ["Perencanaan Wilayah & Kota (PWK)", "Teknik Pengairan & Hidrologi", "Teknik Lingkungan"],
        recommendations: [
          "Penerapan metode zero run-off pada perencanaan drainase kota",
          "Penataan daerah tangkapan air dan sempadan sungai perkotaan",
          "Kajian teknis bersama pemangku kepentingan jasa konstruksi daerah",
        ],
        docUrl: "/#berita",
        docLabel: "Baca Warta Terkait",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
        iconKey: "droplets",
      },
      {
        id: "konstruksi-arsitektur",
        category: "Arsitek & Sipil",
        title: "Standar Keandalan Bangunan Gedung & Keselamatan Konstruksi",
        lead: "Pengawalan standar teknis keselamatan konstruksi, pemenuhan persyaratan Persetujuan Bangunan Gedung (PBG), Sertifikat Laik Fungsi (SLF), dan penegakan kode etik keinsinyuran di wilayah Pangkalpinang.",
        focusArea: "Pengampu Bidang",
        focusDetail: "Arsitektur & Sipil",
        subFocus: "Standar K3 & Keandalan Bangunan",
        disciplines: ["Teknik Sipil Struktur", "Arsitektur", "Manajemen Konstruksi"],
        recommendations: [
          "Peningkatan kepatuhan terhadap standar keselamatan dan kesehatan kerja (K3)",
          "Pendampingan teknis penilaian keandalan bangunan gedung daerah",
          "Pemberdayaan tenaga ahli konstruksi bersertifikasi di Pangkalpinang",
        ],
        docUrl: "/tentang/struktur",
        docLabel: "Lihat Susunan Pengurus",
        image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
        iconKey: "cpu",
      },
      {
        id: "sertifikasi-stri",
        category: "Sertifikasi & STRI",
        title: "Percepatan Surat Tanda Registrasi Insinyur (STRI)",
        lead: "Fasilitasi para sarjana teknik dan praktisi keinsinyuran di Pangkalpinang dalam memproses Formulir Aplikasi Insinyur Profesional (FAIP) guna memperoleh izin praktik resmi STRI sesuai amanat UU No. 11/2014.",
        focusArea: "Regulasi Yuridis",
        focusDetail: "UU No. 11 Tahun 2014",
        subFocus: "Mandat Registrasi Hukum",
        disciplines: ["Seluruh Badan Kejuruan PII", "Praktisi Industri & Konsultan"],
        recommendations: [
          "Asistensi pengisian SIMPoRE dan portofolio keinsinyuran FAIP",
          "Sosialisasi kewajiban hukum STRI bagi seluruh penanggung jawab teknik",
          "Koordinasi regional Korwil Sumatera III bersama Pengurus Pusat PII",
        ],
        docUrl: "https://www.pii.or.id/layanan/sertifikasi",
        docLabel: "Portal Sertifikasi PII",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
        iconKey: "lightbulb",
      },
      {
        id: "pkb-kerjasama",
        category: "PKB & Kerjasama",
        title: "Pengembangan Keprofesian Berkelanjutan (PKB/SKPK)",
        lead: "Penyelenggaraan pelatihan, webinar, dan lokakarya terakreditasi melalui Sistem Informasi Jasa Konstruksi Terintegrasi (SIKI) guna memastikan pemenuhan nilai kredit SKK dan resertifikasi insinyur.",
        focusArea: "Akreditasi",
        focusDetail: "SIKI LPJK Terintegrasi",
        subFocus: "Kredit SKPK Berkelanjutan",
        disciplines: ["Pendidikan Profesi Keinsinyuran", "Kerjasama Antar Lembaga"],
        recommendations: [
          "Integrasi webinar teknis dengan perolehan kredit SKK SIKI resmi",
          "Kerja sama dengan perguruan tinggi dan dinas teknis",
          "Pembinaan calon insinyur muda melalui Program Profesi Insinyur (PPI)",
        ],
        docUrl: "/#agenda",
        docLabel: "Lihat Agenda Resmi",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
        iconKey: "anchor",
      },
    ],
  },

  about: {
    homeHeading: "Organisasi Profesi Insinyur Pangkalpinang",
    historyTitle: aboutContent.history.title,
    historyLead: aboutContent.history.lead,
    historyParagraphs: aboutContent.history.paragraphs,
    historyArchiveCtaLabel: "Telusuri Arsip Sejarah",
    timelineHeading: "Tonggak Sejarah & Landasan Hukum",
    timelineSubtitle:
      "Perkembangan legalitas dan kelembagaan keinsinyuran dari pendirian PII nasional hingga kepengurusan cabang 2024–2027.",
    epochs: [
      {
        period: "UU 11/2014",
        title: "Mandat Regulasi & Payung Hukum Nasional",
        description:
          "Persatuan Insinyur Indonesia merupakan satu-satunya organisasi profesi keinsinyuran yang diakui undang-undang di Indonesia untuk menyelenggarakan registrasi insinyur, penerbitan STRI, dan pembinaan profesi.",
        milestones: [
          "Kewajiban kepemilikan Surat Tanda Registrasi Insinyur (STRI)",
          "Penyelenggaraan Program Profesi Insinyur (PPI) bersama perguruan tinggi",
          "Pengawasan praktik keinsinyuran dan sertifikasi Insinyur Profesional (IPP/IPM/IPU)",
        ],
      },
      {
        period: "Kode Etik",
        title: "Kode Etik Catur Karsa & Sapta Dharma",
        description:
          "Anggota PII mematuhi kode etik keinsinyuran Indonesia terkait keselamatan publik, kejujuran teknis, dan kelestarian lingkungan.",
        milestones: [
          "Mengutamakan keselamatan, kesehatan, dan kesejahteraan masyarakat",
          "Bekerja sesuai kompetensi dan keahlian yang terverifikasi",
          "Menjaga nama baik profesi dan kelestarian lingkungan",
        ],
      },
      {
        period: "2024–2027",
        title: "Kepengurusan Cabang Kota Pangkalpinang",
        description:
          "Pengurus Cabang PII Kota Pangkalpinang periode 2024–2027 dipimpin Ir. Hadi Fitriyansyah, ST., M.PWK. Kegiatannya mencakup kajian drainase kota, pendampingan STRI, dan pelayanan anggota.",
        milestones: [
          "Kajian drainase perkotaan dan penerapan metode zero run-off",
          "Pendampingan pengajuan STRI bagi sarjana teknik dan praktisi daerah",
          "Koordinasi dengan Korwil Sumatera III dan PII Wilayah Babel",
        ],
      },
    ],
    timeline: aboutContent.history.timeline,
    visionTitle: "Visi & Nilai Organisasi",
    visionText: aboutContent.vision.vision,
    missionsHeading: "Misi Cabang",
    missions: aboutContent.vision.missions,
    visionCtaLabel: "Baca Rumusan Lengkap",
    ethicsHeading: "Kode Etik Catur Karsa Sapta Dharma Insinyur Indonesia",
    ethicsBody:
      "Kegiatan dan layanan cabang mengikuti kode etik keinsinyuran: mengutamakan keselamatan, kesehatan, dan kesejahteraan masyarakat, bersikap jujur dan adil, serta terus meningkatkan kompetensi kerja.",
    boardTitle: aboutContent.board.title,
    boardPeriodNote:
      "Masa Bakti 2024–2027 — Susunan pengurus cabang yang membawahi pembinaan anggota, penegakan etika profesi, dan kerja sama teknis di Kota Pangkalpinang.",
    boardSkBadge: "Ditetapkan melalui SK Resmi Pengurus Pusat PII",
    boardCtaLabel: "Buka Direktori Struktur Lengkap",
    boardSections: aboutContent.board.sections,
  },

  news: {
    heading: "Warta Keteknikan & Rilis Cabang",
    subheading: "Publikasi resmi kegiatan, koordinasi wilayah, dan kajian infrastruktur daerah.",
    readMoreLabel: "Baca Selengkapnya di Instagram Resmi",
    secondaryCtaLabel: "Lihat Publikasi",
    categories: ["Semua", "Kajian Teknis", "Organisasi"],
    items: news.map((item) => ({
      id: item.id,
      title: item.title,
      excerpt: item.excerpt,
      date: item.date,
      category: item.category,
      author: item.author ?? "",
      image: item.image,
      link: item.link,
    })),
  },

  benefits: {
    heading: "Manfaat Keanggotaan PII",
    subheading: "Hak praktik resmi, sertifikasi berjenjang, dan pendampingan profesi.",
    description:
      "Keanggotaan PII diperlukan untuk pengurusan STRI, penilaian kompetensi IPP/IPM/IPU, serta akses ke layanan advokasi dan kredit SKPK.",
    ctaLabel: "Registrasi Keanggotaan PII",
    ctaHref: "https://updmember.pii.or.id/auth/register",
    comparisonHeading: "Komparasi Legalitas Praktik",
    comparisonSubheading: "Rujukan UU No. 11 Tahun 2014",
    nonMemberTitle: "Praktisi Tanpa STRI / Non-PII",
    nonMemberBody:
      "Tidak memiliki kewenangan hukum menandatangani kajian teknis formal dan berisiko terkena sanksi administratif maupun pembatalan izin proyek.",
    memberTitle: "Insinyur Profesional Ber-STRI Aktif",
    memberBody:
      "Sah bertindak sebagai penanggung jawab teknis proyek pemerintah maupun swasta, berhak atas standar imbal jasa, serta dinaungi advokasi kode etik PII.",
    pillars: [
      {
        id: "legal",
        badge: "Otoritas Legal",
        title: "Hak Praktik STRI",
        headline: "Kekuatan Hukum Menandatangani Dokumen Teknis Negara",
        description:
          "Sesuai UU No. 11/2014, hanya Insinyur teregistrasi STRI yang sah menandatangani kajian teknis perizinan (PBG/SLF), dokumen DED, AMDAL, dan persetujuan keselamatan proyek.",
        advantages: [
          "Perlindungan terhadap tuntutan malpraktik rekayasa keteknikan",
          "Kewenangan formal memimpin komisi penilai ahli bangunan & konstruksi",
          "Diakui dalam pengadaan barang & jasa pemerintah (LPSE / LKPP)",
        ],
        iconKey: "shield",
      },
      {
        id: "career",
        badge: "Jenjang Karier",
        title: "Sertifikasi IPP / IPM / IPU",
        headline: "Pengakuan Kualifikasi Rekayasa Standar Nasional & ASEAN",
        description:
          "Sertifikasi Insinyur Profesional menjadi bukti kompetensi kerja untuk pengadaan proyek, persyaratan jabatan teknis, dan penugasan nasional.",
        advantages: [
          "Penyetaraan kualifikasi keinsinyuran regional ASEAN (ACPE)",
          "Standarisasi billing rate dan remunerasi tenaga ahli teknik",
          "Akses sidang majelis penilai sesuai jadwal resmi PII",
        ],
        iconKey: "award",
      },
      {
        id: "advocacy",
        badge: "Advokasi Profesi",
        title: "Perlindungan & Jejaring",
        headline: "Pendampingan Hukum & Jejaring Lintas Bidang",
        description:
          "PII membantu anggota dalam sengketa keteknikan, evaluasi kegagalan bangunan, dan koordinasi antar disiplin ilmu teknik di Bangka Belitung.",
        advantages: [
          "Koordinasi bantuan hukum dari tim advokasi PII pusat",
          "Jejaring lintas badan kejuruan (Sipil, Mesin, Tambang, Elektro, PWK)",
          "Rekomendasi cabang untuk penempatan komite teknis daerah",
        ],
        iconKey: "briefcase",
      },
      {
        id: "knowledge",
        badge: "Pengembangan Diri",
        title: "CPD & Kredit SKPK",
        headline: "Pembaruan Kompetensi Teknis & Kredit Resertifikasi",
        description:
          "Kegiatan Pengembangan Keprofesian Berkelanjutan (PKB) untuk memperbarui pengetahuan teknis, tata ruang, dan aturan terbaru.",
        advantages: [
          "Kredit SKPK resmi terintegrasi SIKI LPJK",
          "Akses webinar dan pelatihan teknis bersama perguruan tinggi mitra",
          "Referensi regulasi dan publikasi keteknikan nasional",
        ],
        iconKey: "trending",
      },
    ],
  },

  agenda: {
    heading: "Agenda Resmi & Kredit SKPK",
    subheading: "Webinar teknis, koordinasi wilayah, dan kegiatan kelembagaan PII.",
    ctaLabel: "Info & RSVP",
    categories: ["Semua", "Webinar", "Musyawarah", "Sidang Profesi"],
    items: agenda.map((item) => ({
      ...item,
      accreditationLabel: "SKPK Terakreditasi",
    })),
  },

  partners: {
    heading: "Jejaring Mitra & Kolaborasi Industri",
    subheading: "BUMN, perguruan tinggi teknik, dan perusahaan konstruksi yang bermitra dengan PII.",
    categories: ["Semua", "BUMN & Industri", "Perguruan Tinggi", "Asosiasi & Rekanan"],
    items: partners.map((p) => {
      const cat = categoryMap[p.name] ?? "BUMN & Industri";
      const dims = logoDims[p.name] ?? { w: 240, h: 120 };
      return {
        name: p.name,
        logo: p.logo,
        href: p.href,
        category: cat,
        shortCategory: shortCategoryMap[cat] ?? "Mitra",
        width: dims.w,
        height: dims.h,
      };
    }),
  },

  documents: {
    heading: "Arsip Regulasi & Dokumen Publik",
    subheading: "Landasan hukum keinsinyuran, SK organisasi, dan panduan pengisian FAIP.",
    description:
      "Pratinjau langsung berkas PDF resmi cabang atau buka rujukan perundang-undangan melalui portal JDIH BPK dan Pengurus Pusat PII.",
    searchPlaceholder: "Cari dokumen (mis. Legalitas, UU, FAIP)...",
    categories: ["Semua", "Legalitas", "Formulir"],
    items: [
      {
        id: "sk-organisasi",
        title: "Surat Keterangan Organisasi PII Cabang Pangkalpinang",
        category: "Legalitas",
        description:
          "Dokumen legalitas formal cabang mengenai pengesahan kepengurusan dan penetapan nama domain resmi piipkp.or.id.",
        filesize: "92 KB · PDF",
        updatedAt: "Dokumen Resmi Cabang",
        href: "/documents/surat-keterangan-organisasi-pii-pkp.pdf",
        isOfficialVerified: true,
      },
      {
        id: "uu-11-2014",
        title: "Undang-Undang RI Nomor 11 Tahun 2014 tentang Keinsinyuran",
        category: "Legalitas",
        description:
          "Rujukan yuridis primer mengenai penyelenggaraan keinsinyuran, registrasi keinsinyuran, syarat STRI, dewan insinyur, dan standar layanan profesi.",
        filesize: "Portal JDIH BPK",
        updatedAt: "Dokumen Negara",
        href: "https://peraturan.bpk.go.id/Details/38580/uu-no-11-tahun-2014",
        isOfficialVerified: true,
      },
      {
        id: "pp-25-2019",
        title: "Peraturan Pemerintah RI Nomor 25 Tahun 2019",
        category: "Legalitas",
        description:
          "Peraturan pelaksanaan UU Keinsinyuran mengenai registrasi insinyur, Program Profesi Insinyur, dan Pengembangan Keprofesian Berkelanjutan (PKB).",
        filesize: "Portal JDIH BPK",
        updatedAt: "Dokumen Negara",
        href: "https://peraturan.bpk.go.id/Details/107056/pp-no-25-tahun-2019",
        isOfficialVerified: true,
      },
      {
        id: "panduan-faip",
        title: "Panduan Sertifikasi Insinyur Profesional & Formulir FAIP",
        category: "Formulir",
        description:
          "Pedoman resmi tata cara pengisian Formulir Aplikasi Insinyur Profesional (FAIP) untuk penilaian Insinyur Profesional (IPP/IPM/IPU) PII Pusat.",
        filesize: "Portal PII Pusat",
        updatedAt: "PII Pusat",
        href: "https://www.pii.or.id/layanan/sertifikasi",
        isOfficialVerified: true,
      },
    ],
  },

  pages_meta: {
    sejarahHeroTitle: "Landasan Sejarah & Kelembagaan PII",
    visiMisiHeroTitle: "Visi & Misi Organisasi",
    visiMisiHeroSubtitle:
      "Landasan idealisme dan pedoman aksi Persatuan Insinyur Indonesia Cabang Kota Pangkalpinang.",
    backToHomeLabel: "Kembali ke Beranda",
    notFoundCode: "KOORDINAT 404",
    notFoundTitle: "Halaman Tidak Ditemukan",
    notFoundDescription:
      "Tautan yang Anda tuju mungkin telah dipindahkan atau tidak tersedia di portal resmi PII Cabang Pangkalpinang.",
    errorTitle: "Terjadi Kendala Teknis",
    errorDescription:
      "Halaman ini mengalami kesalahan saat dimuat. Silakan coba muat ulang atau kembali ke beranda utama portal PII Pangkalpinang.",
  },
};
