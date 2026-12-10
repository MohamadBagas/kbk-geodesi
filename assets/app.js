// KBK Geodesi — logika website publik.
// Data: Supabase (dibaca dengan kunci anon publik; dilindungi Row Level Security).
// Jika assets/config.js belum diisi, website memakai data bawaan di bawah ini.
"use strict";
// =====================================================================
// 1. Sumber data
// =====================================================================
const CONFIG = window.KBK_CONFIG || {};
const LANGS = ["id", "en", "zh", "ja"];

const FALLBACK_DATA = {
  projectNas: [
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Pemodelan Deformasi Indonesia Berdasarkan Data Pengamatan INA-CORS BIG",
      author: "Cecep Pratama, S.Si., M.Si., D.Sc.",
      venue: "Penelitian Geodesi • INA-CORS",
      link: "",
    },
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Analisis Deformasi Jembatan Irigasi Talang Bowong, Kalibawang, Kulon Progo Menggunakan Model Analisis Regangan",
      author:
        "Dr. Ir. Bilal Ma’ruf, S.T., M.T. • Dedi Atunggal S.P., S.T., M.Sc.",
      venue: "Penelitian Survei Keteknikan",
      link: "",
    },
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Evaluasi Dinamika Seismik di Kawasan Sesar Opak melalui Pendekatan Teknologi GNSS Geodetik Multi Epoch",
      author:
        "Ir. Nurrohmat Widjajanti, M.T., Ph.D. • Dr. Ir. Dwi Lestari, S.T., M.E.",
      venue: "Penelitian Geodinamika",
      link: "",
    },
    {
      year: 2023,
      yearLabel: "2023",
      title:
        "Model Geodinamik Dan Geoid Pulau Kalimantan Berdasar Data Multi-Satelit-Terestris Geodesi",
      author:
        "Prof. Ir. Leni Sophia Heliani, S.T., M.Sc., D.Sc. • Prof. Ir. Trias Aditya K.M. • I Made Andi Arsana, S.T., ME., Ph.D",
      venue: "Penelitian Geodesi Fisis & Geodinamika",
      link: "",
    },
    {
      year: 2023,
      yearLabel: "2023",
      title:
        "Pembuatan Sistem Cerdas Perekomendasi Penentuan Posisi Berbasis Web",
      author:
        "Ir. Nurrohmat Widjajanti, M.T., Ph.D. • Dedi Atunggal S.P., S.T., M.Sc.",
      venue: "Penelitian Geodesi Geometrik",
      link: "",
    },
    {
      year: 2022,
      yearLabel: "2022",
      title:
        "Analisis Ketersediaan Data dan Layanan InaCORS Periode Juli-Oktober 2022",
      author: "Dedi Atunggal S.P., S.T., M.Sc.",
      venue: "Penelitian Infrastruktur CORS",
      link: "",
    },
    {
      year: 2022,
      yearLabel: "2022",
      title:
        "Pemetaan Tahap II Kawasan Pesisir Poncosari Untuk Kajian Abrasi",
      author: "Prof. Ir. Leni Sophia Heliani, S.T., M.Sc., D.Sc.",
      venue: "Penelitian Hidrografi & Pesisir",
      link: "",
    },
  ],
  projectInt: [
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Analisis Hazard Kegempaan Pulau Sulawesi Berdasarkan Data Multi-Satelit Geodesi",
      author:
        "Prof. Ir. Leni Sophia Heliani, S.T., M.Sc., D.Sc. • Cecep Pratama, S.Si., M.Si., D.Sc.",
      venue: "Kolaborasi Riset Geodinamika Regional",
      link: "",
    },
    {
      year: 2023,
      yearLabel: "2023",
      title:
        "Sistem Instrumen Low Cost untuk Identifikasi dan Karakterisasi Sesar Aktif",
      author: "Cecep Pratama, S.Si., M.Si., D.Sc.",
      venue: "Riset Pemantauan Sesar & Kegempaan",
      link: "",
    },
  ],
  researchNas: [
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Pergerakan Vertikal Titik GNSS CORS Pantai Utara Jawa Tengah dan Sekitarnya Tahun 2021-2023 Menggunakan Pengolahan Metode Precise Point Positioning (PPP)",
      author: "Alya Sitaningrum • Nurrohmat Widjajanti",
      venue:
        "JGISE: Journal of Geospatial Information Science and Engineering",
      link: "",
    },
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Pengaruh Densitas Topografi terhadap Ketelitian Model Geoid (Studi Kasus Pulau Sulawesi)",
      author: "Leni Sophia Heliani • Hendra Noviantara",
      venue:
        "JGISE: Journal of Geospatial Information Science and Engineering",
      link: "",
    },
    {
      year: 2024,
      yearLabel: "2024",
      title: "Pipeline Modeling using UAV LiDAR Technology",
      author: "Iwan Qodar • Nurrohmat Widjajanti",
      venue: "GEOID Journal",
      link: "",
    },
    {
      year: 2023,
      yearLabel: "2023",
      title: "Analisis Uji Beban Jembatan Menggunakan Total station",
      author: "Moh Arief Herusiswoyo • Bilal Ma'ruf",
      venue:
        "JGISE: Journal of Geospatial Information Science and Engineering",
      link: "",
    },
    {
      year: 2022,
      yearLabel: "2022",
      title:
        "Visualisasi Risiko Bencana Gempa Bumi Menggunakan Webgis untuk Mitigasi Bencana (Studi Kasus: Kota Palu, Sulawesi Tengah)",
      author:
        "Cecep Pratama • Gabriel Trisna Yudhanti • Febrian Fitryanik Susanta",
      venue: "Seminar Nasional BIG",
      link: "",
    },
    {
      year: 2021,
      yearLabel: "2021",
      title:
        "Analisis Perbandingan Model 3d Ruangan Di Stasiun MRT Blok M Jakarta Dari Data Terestrial Laser Scanner Dan As-Built Drawing",
      author: "Dedi Atunggal • Abdul Hafish",
      venue: "Semnas Geomatika",
      link: "",
    },
  ],
  researchInt: [
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Strain Accumulation Along the Eastern Java Back–Arc Thrust System Inferred from a Dense Global Navigation Satellite System Network",
      author:
        "Nurrohmat Widjajanti • Cecep Pratama • Iqbal Hanun Azizi • Yulaikhah",
      venue: "Geosciences (MDPI)",
      link: "",
    },
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Strain accumulation in the Mentawai Forearc Sliver, Indonesia, inferred from continuous GNSS-derived strain rate",
      author: "Leni Sophia Heliani • Cecep Pratama",
      venue: "Geodesy and Geodynamics (Elsevier)",
      link: "",
    },
    {
      year: 2023,
      yearLabel: "2023",
      title:
        "The Investigation of Viscoelastic Relaxation Following the 2018 Mw 6.2 Situbondo, Indonesia, Earthquake",
      author: "Endra Gunawan • Cecep Pratama",
      venue: "Geotechnical and Geological Engineering (Springer Link)",
      link: "",
    },
    {
      year: 2022,
      yearLabel: "2022",
      title:
        "Active tectonics of the eastern java based on a decade of recent continuous geodetic observation",
      author:
        "Cecep Pratama • Retno Eka Yuni Purwaningsih • Adelia Sekarsari",
      venue: "Geodesy and Geodynamics (Elsevier)",
      link: "",
    },
    {
      year: 2022,
      yearLabel: "2022",
      title:
        "Optimal design of the Sermo Fault deformation monitoring network using sensitivity criteria",
      author: "Yulaikhah • Nurrohmat Widjajanti",
      venue: "Arabian Journal of Geosciences (Springer)",
      link: "",
    },
  ],
  pengabdianNas: [
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Mitigasi Bencana Banjir dan Tanah Longsor Tebing Sungai Wilayah Permukiman Padat Penduduk berbasis Web Service (Sungai Code)",
      author: "Dr. Ir. Bilal Ma’ruf, S.T., M.T.",
      venue: "PPM Nasional",
      link: "",
    },
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Pembuatan Sistem Informasi Kependudukan Desa Wonolelo Kecamatan Pleret Kabupaten Bantul",
      author: "Dr. Ir. Bambang Kun Cahyono, S.T., M.Sc., IPU.",
      venue: "PPM Nasional",
      link: "",
    },
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Pemetaan Topografi Kawasan Bumi Perkemahan Babarsari, Kelurahan Caturtunggal, Kecamatan Depok, Kabupaten Sleman",
      author: "Dr. Yulaikhah, S.T., MT.",
      venue: "PPM Nasional",
      link: "",
    },
    {
      year: 2023,
      yearLabel: "2023",
      title: "Pembuatan Peta Jaringan Jalan Kota Yogyakarta Tahap I",
      author: "Ir. Nurrohmat Widjajanti, M.T., Ph.D.",
      venue: "PPM Nasional",
      link: "",
    },
  ],
  pengabdianInt: [
    {
      year: 2024,
      yearLabel: "2024",
      title:
        "Advancing academic cooperation and provide recommendations on regional maritime issues",
      author: "Ir. I Made Andi Arsana, S.T., M.E., Ph.D.",
      venue: "PPM Internasional",
      link: "",
    },
    {
      year: 2024,
      yearLabel: "2024",
      title: "International Mobility Program",
      author: "Ir. I Made Andi Arsana, S.T., M.E., Ph.D.",
      venue: "PPM Internasional",
      link: "",
    },
    {
      year: 2023,
      yearLabel: "2023",
      title:
        "Community Services: Seminar on Indonesia-Vietnam Settling Maritime Boundaries in the South China Sea",
      author: "Ir. I Made Andi Arsana, S.T., M.E., Ph.D.",
      venue: "PPM Internasional",
      link: "",
    },
    {
      year: 2022,
      yearLabel: "2022",
      title:
        "Community Services: Global Issues in Fisheries and Wildlife: Maritime Boundaries and Fisheries Management: An Indonesian Perspective",
      author: "Ir. I Made Andi Arsana, S.T., M.E., Ph.D.",
      venue: "PPM Internasional",
      link: "",
    },
    {
      year: 2021,
      yearLabel: "2021",
      title:
        "Participated at the CIL-ANCORS e-Training Course on Alternative Resolutions to Maritime Boundary Disputes",
      author: "Ir. I Made Andi Arsana, S.T., M.E., Ph.D.",
      venue: "PPM Internasional",
      link: "",
    },
  ],
};

const ORGANIZATION_DATA = {
  chair: {
    name: "Prof. Ir. Nurrohmat Widjajanti, M.T., Ph.D., IPU, ASEAN Eng., APEC Eng.",
    focus_id:
      "GNSS/GPS, Geodesi Geometri, Geodinamika, Pemantauan Deformasi",
    focus_en:
      "GNSS/GPS, Geometric Geodesy, Geodynamics, Deformation Monitoring",
    photo:
      "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/Yeni1.png",
    profileUrl: "https://geodesi.ugm.ac.id/dosen/nurrohmat-widjajanti/",
  },
  labs: [
    {
      labName_id: "Lab Geodesi, Geometri, dan Geodesi Fisis",
      labName_en: "Laboratory of Geodesy, Geometry, and Physical Geodesy",
      head: {
        name: "Dr. Ir. Dwi Lestari, S.T., M.E., IPM.",
        focus_id:
          "Analisis Deformasi Geodetik, Rekayasa Geomatika, Geodinamika",
        focus_en:
          "Geodetic Deformation Analysis, Geomatics Engineering, Geodynamics",
        photo:
          "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/Untitled-5.jpg",
        profileUrl: "https://geodesi.ugm.ac.id/dosen/dwi-lestari/",
      },
      members: [
        {
          name: "Prof. Ir. Nurrohmat Widjajanti, M.T., Ph.D., IPU, ASEAN Eng., APEC Eng.",
          focus_id: "GNSS/GPS, Geodesi Geometri, Geodinamika, Deformasi",
          focus_en:
            "GNSS/GPS, Geometric Geodesy, Geodynamics, Deformation",
          photo:
            "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/Yeni1.png",
          profileUrl:
            "https://geodesi.ugm.ac.id/dosen/nurrohmat-widjajanti/",
        },
        {
          name: "Dr. Dedi Atunggal SP, S.T., M.T.",
          focus_id:
            "Penentuan Posisi Geodetik, Infrastruktur CORS/GNSS, Deformasi",
          focus_en:
            "Geodetic Positioning, CORS/GNSS Infrastructure, Deformation",
          photo:
            "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/WhatsApp-Image-2023-03-28-at-16.45.04.jpg",
          profileUrl: "https://geodesi.ugm.ac.id/dosen/dedi-atunggal/",
        },
        {
          name: "Cecep Pratama, S.Si., M.Si., D.Sc.",
          focus_id:
            "InSAR, GNSS Geodesi Satelit, Fisika Gempa, Sesar Aktif",
          focus_en:
            "InSAR, Satellite Geodesy GNSS, Earthquake Physics, Active Faults",
          photo:
            "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2026/04/WhatsApp-Image-2026-04-27-at-3.10.51-PM-1.jpeg",
          profileUrl: "https://geodesi.ugm.ac.id/dosen/cecep-pratama/",
        },
      ],
    },
    {
      labName_id: "Lab Hidrografi",
      labName_en: "Hydrography Laboratory",
      head: {
        name: "Dr. Bambang Kun Cahyono, S.T., M.Sc.",
        focus_id: "Survei Hidrografi, Hidrospasial, Geomatika Terapan",
        focus_en: "Hydrographic Survey, Hydrospatial, Applied Geomatics",
        photo:
          "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/Untitled-4.jpg",
        profileUrl:
          "https://geodesi.ugm.ac.id/dosen/bambang-kun-cahyono/",
      },
      members: [
        {
          name: "Prof. Ir. Leni Sophia Heliani, S.T., M.Sc., D.Sc., IPU.",
          focus_id:
            "Pemodelan Geoid & Gaya Berat, Geodesi Pesisir & Laut",
          focus_en: "Geoid & Gravity Modeling, Coastal & Marine Geodesy",
          photo:
            "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/WhatsApp-Image-2023-03-28-at-08.07.16.jpg",
          profileUrl:
            "https://geodesi.ugm.ac.id/dosen/leni-sophia-heliani/",
        },
        {
          name: "Ir. Abdul Basith, S.T., M.Si., Ph.D.",
          focus_id:
            "Oseanografi & Atmosfer, Geomatika Kelautan & Pesisir",
          focus_en:
            "Oceanography & Atmosphere, Marine & Coastal Geomatics",
          photo:
            "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/af55c83f47883bfbf3ca33d2c21ebd7e-1024x1024.jpg",
          profileUrl: "https://geodesi.ugm.ac.id/dosen/abdul-basith/",
        },
        {
          name: "Ir. I Made Andi Arsana, S.T., M.E., Ph.D.",
          focus_id:
            "Aspek Geospasial Hukum Laut, Batas Maritim, Kelautan",
          focus_en:
            "Geospatial Law of the Sea, Maritime Boundaries, Ocean Affairs",
          photo:
            "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2026/08/PakAndi.png",
          profileUrl: "https://geodesi.ugm.ac.id/dosen/andi-arsana/",
        },
        {
          name: "Ir. Maritsa Faridatunnisa, S.T., M.Eng.",
          focus_id: "Hidrografi & Pemetaan Wilayah Perairan",
          focus_en: "Hydrography & Marine Spatial Mapping",
          photo:
            "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/150ef5c615a3a13276d46bfc57315c8e.jpg",
          profileUrl: "https://geodesi.ugm.ac.id/dosen/",
        },
      ],
    },
    {
      labName_id: "Lab Survei Keteknikan",
      labName_en: "Engineering Survey Laboratory",
      head: {
        name: "Dr. Ir. Yulaikhah, S.T., M.T.",
        focus_id: "Survei Keteknikan, Pemantauan Deformasi, Kadaster",
        focus_en: "Engineering Survey, Deformation Monitoring, Cadastre",
        photo:
          "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/Untitled-1.jpg",
        profileUrl: "https://geodesi.ugm.ac.id/dosen/yulaikhah/",
      },
      members: [
        {
          name: "Dr. Bilal Ma'ruf, S.T., M.T.",
          focus_id:
            "Survei Rekayasa & Deformasi Struktur, Jaring Kontrol",
          focus_en:
            "Engineering & Structural Deformation Survey, Control Networks",
          photo:
            "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/Bilal-Maruf-e1628181855785.jpg",
          profileUrl: "https://geodesi.ugm.ac.id/dosen/bilal-maruf/",
        },
        {
          name: "Ir. Hilmiyati Ulinnuha, S.T., M.Eng.",
          focus_id:
            "Rekayasa Geomatika, Survei Geodetik & Analisis Spasial",
          focus_en:
            "Geomatics Engineering, Geodetic Survey & Spatial Analysis",
          photo:
            "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/Screenshot_3-removebg-preview.jpg",
          profileUrl:
            "https://geodesi.ugm.ac.id/dosen/hilmiyati-ulinnuha/",
        },
        {
          name: "Mohamad Bagas Setiawan, S.T., M.Eng.",
          focus_id: "Rekayasa Geomatika, Survei Terestris & Keteknikan",
          focus_en:
            "Geomatics Engineering, Terrestrial & Engineering Survey",
          photo:
            "https://geodesi.ugm.ac.id/wp-content/uploads/sites/8/2023/03/04014d19ce074969119ddf1c4d9b23de.jpg",
          profileUrl:
            "https://geodesi.ugm.ac.id/dosen/mohamad-bagas-setiawan/",
        },
      ],
    },
  ],
};

// Koordinat geografis nyata (lon/lat). label = [dx, dy, anchor] saat peta diperbesar ke Jawa.
const UGM = {
  id: "ugm",
  name: "Geodesi UGM",
  fullName: "Departemen Teknik Geodesi FT UGM",
  lon: 110.3776,
  lat: -7.7656,
  locationLabel: "Yogyakarta",
};

// Logo mitra dicoba berurutan:
//   1) file lokal di folder "logo-mitra/" (unggah logo resmi dengan nama <id>.png agar paling tajam),
//   2) berkas logo publik yang sudah dicek (Wikimedia / situs resmi),
//   3) ikon situs resmi mitra (layanan favicon Google) sebagai cadangan.
const LOGO_DIR = "logo-mitra/";
const favicon = (domain) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=256`;

const NATIONAL_PARTNERS = [
  {
    id: "big",
    name: "BIG",
    fullName: "Badan Informasi Geospasial",
    url: "https://big.go.id/",
    logos: [LOGO_DIR + "big.png", favicon("big.go.id")],
    lon: 106.851,
    lat: -6.488,
    locationLabel: "Cibinong, Jawa Barat",
    country: "ID",
    label: [-12, 14, "end"],
  },
  {
    id: "bpn",
    name: "ATR/BPN",
    fullName: "Kementerian ATR/BPN",
    url: "https://www.atrbpn.go.id/",
    logos: [LOGO_DIR + "bpn.png", favicon("atrbpn.go.id")],
    lon: 106.7989,
    lat: -6.2381,
    locationLabel: "Jakarta",
    country: "ID",
    label: [-12, 0, "end"],
  },
  {
    id: "brin",
    name: "BRIN",
    fullName: "Badan Riset dan Inovasi Nasional",
    url: "https://www.brin.go.id/",
    logos: [
      LOGO_DIR + "brin.png",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Logo_of_National_Research_and_Innovation_Agency_of_Indonesia.svg/640px-Logo_of_National_Research_and_Innovation_Agency_of_Indonesia.svg.png",
      favicon("brin.go.id"),
    ],
    lon: 106.8229,
    lat: -6.187,
    locationLabel: "Jakarta",
    country: "ID",
    label: [12, -10, "start"],
  },
  {
    id: "itb",
    name: "ITB",
    fullName: "Institut Teknologi Bandung",
    url: "https://www.itb.ac.id/",
    logos: [
      LOGO_DIR + "itb.png",
      "https://upload.wikimedia.org/wikipedia/en/thumb/8/85/Institut_Teknologi_Bandung_logo.svg/640px-Institut_Teknologi_Bandung_logo.svg.png",
      favicon("itb.ac.id"),
    ],
    lon: 107.61,
    lat: -6.891,
    locationLabel: "Bandung, Jawa Barat",
    country: "ID",
    label: [12, 12, "start"],
  },
  {
    id: "undip",
    name: "UNDIP",
    fullName: "Universitas Diponegoro",
    url: "https://www.undip.ac.id/",
    logos: [
      LOGO_DIR + "undip.png",
      "https://mm.feb.undip.ac.id/wp-content/uploads/2021/11/universitas-diponegoro-logo.png",
      favicon("undip.ac.id"),
    ],
    lon: 110.439,
    lat: -7.05,
    locationLabel: "Semarang, Jawa Tengah",
    country: "ID",
    label: [12, -8, "start"],
  },
  {
    id: "its",
    name: "ITS",
    fullName: "Institut Teknologi Sepuluh Nopember",
    url: "https://www.its.ac.id/",
    logos: [
      LOGO_DIR + "its.png",
      "https://en.wikipedia.org/wiki/Special:FilePath/Sepuluh_Nopember_Institute_of_Technology_Logo.png?width=400",
      favicon("its.ac.id"),
    ],
    lon: 112.7947,
    lat: -7.2817,
    locationLabel: "Surabaya, Jawa Timur",
    country: "ID",
    label: [12, -8, "start"],
  },
];

const INTERNATIONAL_PARTNERS = [
  {
    id: "ncku",
    name: "NCKU",
    fullName: "National Cheng Kung University",
    url: "https://web.ncku.edu.tw/",
    logos: [
      LOGO_DIR + "ncku.png",
      "https://upload.wikimedia.org/wikipedia/en/thumb/8/83/National_Cheng_Kung_University_logo.svg/640px-National_Cheng_Kung_University_logo.svg.png",
      favicon("ncku.edu.tw"),
    ],
    lon: 120.219,
    lat: 22.997,
    locationLabel: "Tainan, Taiwan",
    country: "TW",
    label: [10, -8, "start"],
  },
  {
    id: "nagoya",
    name: "Nagoya Univ.",
    fullName: "Nagoya University",
    url: "https://en.nagoya-u.ac.jp/",
    logos: [LOGO_DIR + "nagoya.png", favicon("nagoya-u.ac.jp")],
    lon: 136.966,
    lat: 35.154,
    locationLabel: "Nagoya, Japan",
    country: "JP",
    label: [10, -8, "start"],
  },
];

const ALL_PARTNERS = [
  ...NATIONAL_PARTNERS.map((p) => ({ ...p, group: "national" })),
  ...INTERNATIONAL_PARTNERS.map((p) => ({
    ...p,
    group: "international",
  })),
];

// ---------------------------------------------------------------------
// Foto bebas lisensi (Wikimedia Commons / NOAA / USGS / NASA)
// ---------------------------------------------------------------------
const commons = (name) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=1200`;
const FREE_PHOTOS = {
  totalStation: {
    src: commons("Rec_Elta_3.jpg"),
    credit: "Wikimedia Commons",
  },
  gnssRtk: {
    src: commons("Surveyor_Using_GNSS_Receiver_with_RTK_Solution.jpg"),
    credit: "Wikimedia Commons · CC BY 4.0",
  },
  gnssMonument: {
    src: "https://s3.amazonaws.com/s3-east-testmedia-noaa.woc.noaa.gov/dam/Photos/legacy/pl23_geod0564.jpg",
    credit: "NOAA Photo Library · Public Domain",
  },
  corsA: {
    src: "https://www.ngs.noaa.gov/CORS/SitePhotos/Required/mdsi/mdsi_ant_monu.jpg",
    credit: "NOAA National Geodetic Survey",
  },
  corsB: {
    src: "https://www.ngs.noaa.gov/CORS/SitePhotos/Required/nola/nola_ant_monu.jpg",
    credit: "NOAA National Geodetic Survey",
  },
  tlsBridge: {
    src: commons("Terrestrial_Laser_Scanning_of_a_bridge.jpg"),
    credit: "Wikimedia Commons",
  },
  lidarRobot: {
    src: commons("LIDAR_equipped_mobile_robot.jpg"),
    credit: "Wikimedia Commons",
  },
  echoSounding: {
    src: commons("Echo_Sounding_USN.jpg"),
    credit: "U.S. Navy via Wikimedia Commons · Public Domain",
  },
  echoDiagram: {
    src: "https://s3.amazonaws.com/s3-east-testmedia-noaa.woc.noaa.gov/dam/Photos/legacy/pl23_ship3203.jpg",
    credit: "NOAA Photo Library · Public Domain",
  },
  multibeamUsgs: {
    src: "https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/thumbnails/image/Reson7111.JPG",
    credit: "USGS · Public Domain",
  },
  multibeamTransducer: {
    src: "https://s3.amazonaws.com/s3-east-testmedia-noaa.woc.noaa.gov/dam/Photos/legacy/pl23_theb4127.jpg",
    credit: "NOAA Photo Library · Public Domain",
  },
  surveyShip: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Fis01334_%2827555144884%29.jpg/640px-Fis01334_%2827555144884%29.jpg",
    credit: "NOAA via Wikimedia Commons",
  },
  geoid: {
    src: commons("Geoid_undulation_to_scale.jpg"),
    credit: "ICGEM via Wikimedia Commons · CC BY",
  },
  gravity: {
    src: commons("Gravity_anomalies_on_Earth.jpg"),
    credit: "NASA · Public Domain",
  },
};

// Foto alat: unggah foto lab sendiri ke folder "foto-fasilitas/" dengan nama <id>-1.jpg, <id>-2.jpg, … (maks. 8)
// agar otomatis menggantikan foto bebas lisensi di bawah.
const FACILITY_PHOTO_DIR = "foto-fasilitas/";
const FACILITY_PHOTO_MAX = 8;

const FACILITIES_DATA = [
  {
    id: "total-station",
    title: "Total Station",
    icon: "fa-solid fa-crosshairs",
    desc_id:
      "Pengukuran sudut dan jarak elektronik presisi untuk pemetaan topografi, kadastral, dan rekayasa.",
    desc_en:
      "Precise electronic angle and distance measurement for topographic, cadastral, and engineering surveys.",
    how_id:
      "Total station membidik prisma di titik target, lalu mengukur sudut horizontal, sudut vertikal, dan jarak miring dengan gelombang elektromagnetik (EDM). Dari ketiga besaran itu koordinat 3D titik dihitung secara langsung.",
    how_en:
      "The total station sights a prism at the target and measures the horizontal angle, vertical angle, and slope distance with electronic distance measurement (EDM). The 3D coordinates of the point are computed directly from these values.",
    uses_id: [
      "Pemetaan topografi dan situasi",
      "Pemantauan deformasi jembatan dan bangunan",
      "Uji beban dan stake-out konstruksi",
    ],
    uses_en: [
      "Topographic and detail mapping",
      "Deformation monitoring of bridges and buildings",
      "Load testing and construction stake-out",
    ],
    photos: [FREE_PHOTOS.totalStation, FREE_PHOTOS.tlsBridge],
  },
  {
    id: "gnss",
    title_id: "Receiver GNSS",
    title_en: "GNSS Receiver",
    icon: "fa-solid fa-satellite-dish",
    desc_id:
      "Penerima sinyal satelit multi-frekuensi untuk penentuan posisi teliti, jaring kontrol, dan studi deformasi.",
    desc_en:
      "Multi-frequency satellite receivers for precise positioning, control networks, and deformation studies.",
    how_id:
      "Receiver menerima sinyal dari minimal empat satelit GNSS (GPS, GLONASS, Galileo, BeiDou). Dari jarak ke tiap satelit, posisi tiga dimensi antena dihitung; pengamatan fase gelombang pembawa memberi ketelitian hingga milimeter.",
    how_en:
      "The receiver tracks at least four GNSS satellites (GPS, GLONASS, Galileo, BeiDou). Ranging to each satellite gives the antenna's 3D position; carrier-phase observations push precision to the millimetre level.",
    uses_id: [
      "Jaring kontrol geodetik",
      "Pemantauan sesar aktif dan deformasi kerak bumi",
      "Survei RTK untuk pemetaan cepat",
    ],
    uses_en: [
      "Geodetic control networks",
      "Active fault and crustal deformation monitoring",
      "RTK surveys for rapid mapping",
    ],
    photos: [FREE_PHOTOS.gnssRtk, FREE_PHOTOS.gnssMonument],
  },
  {
    id: "cors",
    title: "CORS",
    icon: "fa-solid fa-tower-broadcast",
    desc_id:
      "Stasiun referensi kontinu untuk penyediaan data posisi dan analisis dinamika kerak bumi.",
    desc_en:
      "Continuously operating reference stations for positioning data and crustal dynamics analysis.",
    how_id:
      "Antena GNSS terpasang permanen dan merekam data 24 jam. Data dikirim ke server untuk menghasilkan koreksi real-time (NTRIP/RTK) bagi pengguna di lapangan, sekaligus deret waktu posisi untuk melihat pergerakan tektonik.",
    how_en:
      "A permanently mounted GNSS antenna logs data around the clock. Data streams to a server that generates real-time corrections (NTRIP/RTK) for field users and builds position time series that reveal tectonic motion.",
    uses_id: [
      "Layanan koreksi RTK untuk survei",
      "Deret waktu posisi untuk geodinamika",
      "Kerangka referensi lokal",
    ],
    uses_en: [
      "RTK correction service for surveys",
      "Position time series for geodynamics",
      "Local reference frame",
    ],
    photos: [FREE_PHOTOS.corsA, FREE_PHOTOS.corsB],
  },
  {
    id: "tls",
    title: "Terrestrial Laser Scanner",
    icon: "fa-solid fa-cube",
    desc_id:
      "Pemindaian laser statis berdensitas tinggi untuk point cloud 3D bangunan, jembatan, dan cagar budaya.",
    desc_en:
      "High-density static laser scanning for 3D point clouds of buildings, bridges, and heritage sites.",
    how_id:
      "Pemindai berputar di atas tripod sambil memancarkan pulsa laser ke segala arah. Setiap pantulan menjadi satu titik berkoordinat; jutaan titik membentuk point cloud 3D. Beberapa posisi pindai digabung (registrasi) memakai target bersama.",
    how_en:
      "The scanner rotates on a tripod while firing laser pulses in every direction. Each return becomes a coordinated point; millions of points form a 3D point cloud. Several setups are merged (registered) using common targets.",
    uses_id: [
      "Model 3D as-built bangunan dan stasiun",
      "Dokumentasi cagar budaya",
      "Analisis deformasi struktur",
    ],
    uses_en: [
      "As-built 3D models of buildings and stations",
      "Heritage documentation",
      "Structural deformation analysis",
    ],
    photos: [FREE_PHOTOS.tlsBridge],
  },
  {
    id: "slam",
    title: "SLAM LiDAR",
    icon: "fa-solid fa-route",
    desc_id:
      "Pemetaan kinematik berbasis SLAM untuk pemindaian 3D di area kompleks dan dinamis.",
    desc_en:
      "SLAM-based kinematic mapping for 3D scanning of complex, dynamic environments.",
    how_id:
      "Pemindai dibawa sambil bergerak. Algoritme SLAM (Simultaneous Localization and Mapping) memperkirakan lintasan alat sekaligus menyusun peta 3D dari data LiDAR, sehingga tidak bergantung pada GNSS—cocok untuk dalam ruangan, terowongan, dan hutan.",
    how_en:
      "The scanner is carried while moving. The SLAM (Simultaneous Localization and Mapping) algorithm estimates the device's trajectory while building a 3D map from LiDAR data, with no reliance on GNSS—ideal for indoors, tunnels, and forests.",
    uses_id: [
      "Pemetaan interior dan terowongan",
      "Inventarisasi aset dan utilitas",
      "Survei cepat area luas",
    ],
    uses_en: [
      "Interior and tunnel mapping",
      "Asset and utility inventory",
      "Rapid surveys of large areas",
    ],
    photos: [FREE_PHOTOS.lidarRobot],
  },
  {
    id: "sbes",
    title: "Single Beam Echosounder",
    icon: "fa-solid fa-water",
    desc_id:
      "Pemeruman akustik saluran tunggal untuk kedalaman dan profil batimetri perairan dangkal hingga pesisir.",
    desc_en:
      "Single-channel acoustic sounding for depth and bathymetric profiles in shallow and coastal waters.",
    how_id:
      "Transduser di bawah kapal memancarkan satu pulsa suara tegak lurus ke dasar perairan. Kedalaman dihitung dari waktu tempuh pulsa (d = v × t / 2), dan posisi tiap titik kedalaman dicatat bersamaan dengan GNSS.",
    how_en:
      "A transducer under the boat sends a single sound pulse straight down to the bottom. Depth is computed from travel time (d = v × t / 2), and each sounding is positioned simultaneously with GNSS.",
    uses_id: [
      "Pemeruman sungai, waduk, dan pelabuhan",
      "Profil batimetri kawasan pesisir",
      "Kajian sedimentasi dan abrasi",
    ],
    uses_en: [
      "Sounding rivers, reservoirs, and ports",
      "Coastal bathymetric profiles",
      "Sedimentation and erosion studies",
    ],
    photos: [FREE_PHOTOS.echoSounding, FREE_PHOTOS.echoDiagram],
  },
  {
    id: "mbes",
    title: "Multibeam Echosounder",
    icon: "fa-solid fa-ship",
    desc_id:
      "Pemeruman multi-berkas untuk batimetri cakupan lebar dan karakterisasi dasar perairan.",
    desc_en:
      "Swath multibeam sounding for wide-coverage bathymetry and seabed characterization.",
    how_id:
      "Ratusan berkas suara dipancarkan sekaligus membentuk kipas di bawah kapal. Setiap sapuan menghasilkan satu lajur kedalaman selebar beberapa kali kedalaman air, sehingga dasar perairan terpetakan penuh.",
    how_en:
      "Hundreds of sound beams fan out beneath the vessel at once. Each ping yields a swath of depths several times wider than the water depth, giving full coverage of the seabed.",
    uses_id: [
      "Peta batimetri detail",
      "Inspeksi alur pelayaran dan struktur bawah air",
      "Karakterisasi dasar laut (backscatter)",
    ],
    uses_en: [
      "Detailed bathymetric maps",
      "Channel and underwater structure inspection",
      "Seabed characterization (backscatter)",
    ],
    photos: [
      FREE_PHOTOS.multibeamUsgs,
      FREE_PHOTOS.multibeamTransducer,
      FREE_PHOTOS.surveyShip,
    ],
  },
];

// Workstation lab (jumlah PC per lab) + tautan layanan peminjaman
const PC_BOOKING_URL =
  "https://layanangeodesiugm.github.io/peminjaman-pc-lab/";
const WORKSTATIONS = [
  {
    lab_id: "Lab Hidrografi",
    lab_en: "Hydrography Lab",
    lab_zh: "水文测量实验室",
    lab_ja: "水路測量研究室",
    code: "PC-HIDRO",
    count: 3,
  },
  {
    lab_id: "Lab Geodesi Geometri dan Geodesi Fisis",
    lab_en: "Geometric & Physical Geodesy Lab",
    lab_zh: "几何与物理大地测量实验室",
    lab_ja: "幾何・物理測地学研究室",
    code: "PC-GGGF",
    count: 4,
  },
  {
    lab_id: "Lab Survei dan Pemetaan",
    lab_en: "Surveying & Mapping Lab",
    lab_zh: "测量与制图实验室",
    lab_ja: "測量・地図作成研究室",
    code: "PC-SP",
    count: 3,
  },
];

const EXPERTISE_AREAS = [
  {
    id: "Geodesi, Geodinamika, dan Geodesi Fisis",
    en: "Geodesy, Geodynamics, and Physical Geodesy",
  },
  { id: "Hidrografi", en: "Hydrography" },
  { id: "Survei Keteknikan", en: "Engineering Surveying" },
];

// Deskripsi singkat tiap bidang keahlian (urutan sama dengan EXPERTISE_AREAS / tabel labs)
const EXPERTISE_DESC = [
  {
    id: "Penentuan posisi teliti dengan GNSS dan CORS, pemantauan deformasi kerak bumi dan sesar aktif (termasuk InSAR), serta pemodelan geoid dan medan gaya berat.",
    en: "Precise positioning with GNSS and CORS, monitoring of crustal deformation and active faults (including InSAR), and geoid and gravity field modelling.",
    zh: "利用 GNSS 和 CORS 进行精密定位，监测地壳形变与活动断层（包括 InSAR），以及大地水准面与重力场建模。",
    ja: "GNSS・CORSによる精密測位、地殻変動と活断層のモニタリング（InSARを含む）、ジオイド・重力場のモデリング。",
  },
  {
    id: "Survei batimetri dengan echosounder single- dan multibeam, pemetaan wilayah pesisir dan perairan, serta aspek geospasial hukum laut dan batas maritim.",
    en: "Bathymetric surveys with single- and multibeam echosounders, coastal and marine mapping, and the geospatial aspects of the law of the sea and maritime boundaries.",
    zh: "使用单波束和多波束测深仪进行水深测量，海岸与水域测图，以及海洋法与海洋边界的地理空间问题。",
    ja: "シングルビーム・マルチビーム測深機による水深測量、沿岸・海域のマッピング、海洋法と海洋境界の地理空間的側面。",
  },
  {
    id: "Survei rekayasa presisi tinggi untuk konstruksi dan infrastruktur, pemantauan deformasi jembatan dan bangunan, jaring kontrol, serta pemindaian 3D dengan laser scanner.",
    en: "High-precision engineering surveys for construction and infrastructure, deformation monitoring of bridges and buildings, control networks, and 3D laser scanning.",
    zh: "面向施工与基础设施的高精度工程测量、桥梁和建筑物形变监测、控制网以及三维激光扫描。",
    ja: "建設・インフラ向けの高精度な工学測量、橋梁・建物の変形モニタリング、基準点網、3次元レーザースキャン。",
  },
];

// =====================================================================
// 2. Teks antarmuka (ID / EN)
// =====================================================================
const TABS = [
  { id: "home", label: { id: "Beranda", en: "Home", zh: "首页", ja: "ホーム" } },
  { id: "project", label: { id: "Proyek", en: "Projects", zh: "项目", ja: "プロジェクト" } },
  {
    id: "research",
    label: { id: "Riset & Publikasi", en: "Research & Publications", zh: "研究与出版物", ja: "研究・出版物" },
  },
  {
    id: "pengabdian",
    label: { id: "Pengabdian Masyarakat", en: "Community Service", zh: "社会服务", ja: "社会貢献" },
  },
  { id: "portofolio", label: { id: "Portofolio", en: "Portfolio", zh: "研究组合", ja: "ポートフォリオ" } },
  {
    id: "profile",
    label: { id: "Profil & Mitra", en: "Profile & Partners", zh: "简介与合作伙伴", ja: "概要・パートナー" },
  },
  {
    id: "fasilitas",
    label: { id: "Fasilitas Lab", en: "Lab Facilities", zh: "实验室设施", ja: "研究室設備" },
  },
];
const DATA_TABS = ["project", "research", "pengabdian"];

const TAB_BANNERS = {
  home: { id: "Beranda", en: "Home", desc_id: "", desc_en: "" },
  project: {
    id: "Proyek Penelitian",
    en: "Research Projects",
    desc_id:
      "Proyek penelitian geospasial: pemantauan deformasi, pemetaan pesisir dan hidrografi, serta infrastruktur referensi.",
    desc_en:
      "Geospatial research projects in deformation monitoring, coastal and hydrographic mapping, and reference infrastructure.",
  },
  research: {
    id: "Riset & Publikasi",
    en: "Research & Publications",
    desc_id:
      "Publikasi nasional dan internasional di bidang geodesi geometrik, geodinamika, geodesi fisis, hidrografi, dan survei keteknikan.",
    desc_en:
      "National and international publications in geometric geodesy, geodynamics, physical geodesy, hydrography, and engineering surveying.",
  },
  pengabdian: {
    id: "Pengabdian kepada Masyarakat",
    en: "Community Service",
    desc_id:
      "Penerapan keilmuan geodesi untuk pemberdayaan masyarakat, mitigasi bencana, tata ruang, dan kerja sama maritim.",
    desc_en:
      "Applying geodetic expertise to community empowerment, disaster mitigation, spatial planning, and maritime cooperation.",
  },
  profile: {
    id: "Profil & Mitra",
    en: "Profile & Partners",
    desc_id:
      "Gambaran KBK Geodesi, struktur ketua dan tiga laboratorium, serta jejaring mitra nasional dan internasional.",
    desc_en:
      "About KBK Geodesi, its chair and three laboratories, and its national and international partner network.",
  },
  fasilitas: {
    id: "Fasilitas Laboratorium",
    en: "Laboratory Facilities",
    desc_id:
      "Peralatan survei lapangan, sistem pemeruman hidrografi, stasiun referensi, dan komputasi spasial.",
    desc_en:
      "Field survey instruments, hydrographic sounding systems, reference stations, and spatial computing.",
  },
};

const I18N = {
  id: {
    nasional: "Nasional",
    internasional: "Internasional",
    highlight: "Highlight",
    archive: {
      project: "Arsip Proyek",
      research: "Arsip Riset & Publikasi",
      pengabdian: "Arsip Pengabdian Masyarakat",
    },
    entries: (n) => `${n} entri`,
    prev: "Sebelumnya",
    next: "Selanjutnya",
    detail: "Selengkapnya",
    empty: "Belum ada data untuk kategori ini.",
    stats: {
      project: "Proyek",
      research: "Publikasi",
      pengabdian: "Pengabdian",
      partners: "Mitra",
    },
    sync: {
      loading: "Menyinkronkan data…",
      live: "Data tersinkron dari basis data",
      partial: (n) => `${n}/7 sumber tersinkron · sisanya data bawaan`,
      offline: "Menampilkan data bawaan",
    },
    about: "Tentang KBK",
    aboutTitle: "KBK Geodesi, Departemen Teknik Geodesi FT UGM",
    aboutText:
      "Kelompok Bidang Keahlian (KBK) Geodesi menaungi pengembangan keilmuan dan rekayasa geodesi geometrik, geodinamika, geodesi fisis, hidrografi, serta survei keteknikan. Melalui riset spasial, pemantauan deformasi, pemetaan batas maritim, dan survei rekayasa presisi tinggi, KBK Geodesi mendukung pengelolaan sumber daya alam, mitigasi kebencanaan, dan pembangunan infrastruktur berkelanjutan di tingkat nasional maupun internasional.",
    areas: "Bidang keahlian",
    chair: "Ketua KBK",
    head: "Kepala Lab",
    members: "Anggota",
    profile: "Profil",
    kbkUnit: "KBK Geodesi",
    kbkScope: "Bidang keahlian",
    welcome: "Selamat datang",
    ctaProfile: "Profil & struktur",
    ctaFacility: "Fasilitas lab",
    seeStructure: "Selengkapnya",
    latest: "Kegiatan terbaru",
    partnersTitle: "Mitra kolaborasi",
    seeMap: "Selengkapnya",
    facilityOpen: "Lihat foto & penjelasan",
    training: {
      title: "Pelatihan",
      badge: "Dalam pengembangan",
      desc: "Program pelatihan KBK Geodesi untuk mahasiswa, instansi, dan industri sedang kami siapkan. Jadwal, topik, dan cara pendaftaran akan diumumkan di halaman ini.",
      note: "Segera hadir",
    },
    photoCount: (n) => `${n} foto`,
    pcTotal: (n) => `${n} unit PC di tiga laboratorium`,
    pcBook: "Pinjam PC",
    mapViews: { world: "Dunia", indonesia: "Indonesia" },
    nationalPartners: "Mitra nasional",
    intlPartners: "Mitra internasional",
    partnersCount: (n) => `${n} mitra`,
    countries: (n) => `${n} negara`,
    fromUgm: "dari Yogyakarta",
    wheelHint: "Tahan Ctrl lalu scroll untuk memperbesar peta",
    clusterHint: "Klik untuk melihat sebaran di Indonesia",
    website: "Situs resmi",
    ugmNode: "Titik pusat jejaring",
  },
  en: {
    nasional: "National",
    internasional: "International",
    highlight: "Highlight",
    archive: {
      project: "Project Archive",
      research: "Research & Publication Archive",
      pengabdian: "Community Service Archive",
    },
    entries: (n) => `${n} entries`,
    prev: "Previous",
    next: "Next",
    detail: "Read more",
    empty: "No entries in this category yet.",
    stats: {
      project: "Projects",
      research: "Publications",
      pengabdian: "Service",
      partners: "Partners",
    },
    sync: {
      loading: "Syncing data…",
      live: "Synced with database",
      partial: (n) => `${n}/7 sources synced · rest from local data`,
      offline: "Showing local data",
    },
    about: "About",
    aboutTitle: "KBK Geodesi, Department of Geodetic Engineering FT UGM",
    aboutText:
      "The Geodesy Expertise Group (KBK Geodesi) advances research and engineering in geometric geodesy, geodynamics, physical geodesy, hydrography, and engineering surveying. Through spatial research, deformation monitoring, maritime boundary mapping, and high-precision engineering surveys, KBK Geodesi supports natural resource management, disaster mitigation, and sustainable infrastructure nationally and internationally.",
    areas: "Areas of expertise",
    chair: "Head of KBK",
    head: "Lab Head",
    members: "Members",
    profile: "Profile",
    kbkUnit: "KBK Geodesi",
    kbkScope: "Areas of expertise",
    welcome: "Welcome",
    ctaProfile: "Profile & structure",
    ctaFacility: "Lab facilities",
    seeStructure: "Read more",
    latest: "Latest activities",
    partnersTitle: "Collaboration partners",
    seeMap: "Read more",
    facilityOpen: "View photos & details",
    training: {
      title: "Training",
      badge: "In development",
      desc: "KBK Geodesi training programmes for students, agencies, and industry are being prepared. Schedules, topics, and registration details will be announced on this page.",
      note: "Coming soon",
    },
    photoCount: (n) => `${n} photo${n === 1 ? "" : "s"}`,
    pcTotal: (n) => `${n} PCs across three laboratories`,
    pcBook: "Book a PC",
    mapViews: { world: "World", indonesia: "Indonesia" },
    nationalPartners: "National partners",
    intlPartners: "International partners",
    partnersCount: (n) => `${n} partners`,
    countries: (n) => `${n} countries`,
    fromUgm: "from Yogyakarta",
    wheelHint: "Hold Ctrl and scroll to zoom the map",
    clusterHint: "Click to see partners across Java",
    website: "Official website",
    ugmNode: "Network hub",
  },
};

// ---- Bahasa Mandarin & Jepang, kunci baru ----
// Teks antarmuka tambahan: bahasa Mandarin (zh) & Jepang (ja), serta kunci baru untuk semua bahasa.
// Disisipkan ke assets/app.js oleh scripts/transform_site.py.
const I18N_ZH = {
  nasional: "国内",
  internasional: "国际",
  highlight: "精选",
  archive: { project: "项目档案", research: "研究与出版物档案", pengabdian: "社会服务档案" },
  entries: (n) => `${n} 条`,
  prev: "上一页",
  next: "下一页",
  detail: "查看更多",
  empty: "该类别暂无数据。",
  stats: { project: "项目", research: "出版物", pengabdian: "社会服务", partners: "合作伙伴" },
  sync: {
    loading: "正在同步数据…",
    live: "数据已同步",
    partial: (n) => `${n}/7 个数据源已同步 · 其余为内置数据`,
    offline: "显示内置数据",
  },
  about: "关于我们",
  aboutTitle: "KBK Geodesi——加札马达大学工学院大地测量工程系",
  aboutText:
    "大地测量专业领域组（KBK Geodesi）致力于几何大地测量、地球动力学、物理大地测量、水文测量和工程测量的科学与工程发展。通过空间研究、形变监测、海洋边界制图和高精度工程测量，KBK Geodesi 在国家和国际层面支持自然资源管理、防灾减灾和可持续基础设施建设。",
  areas: "专业领域",
  chair: "KBK 负责人",
  head: "实验室主任",
  members: "成员",
  profile: "简介",
  kbkUnit: "KBK Geodesi",
  kbkScope: "专业领域",
  welcome: "欢迎",
  ctaProfile: "简介与组织结构",
  ctaFacility: "实验室设施",
  seeStructure: "查看更多",
  latest: "最新动态",
  partnersTitle: "合作伙伴",
  seeMap: "查看更多",
  facilityOpen: "查看照片与说明",
  training: {
    title: "培训",
    badge: "筹备中",
    desc: "KBK Geodesi 面向学生、政府机构与业界的培训项目正在筹备中。课程安排、主题与报名方式将在本页公布。",
    note: "敬请期待",
  },
  photoCount: (n) => `${n} 张照片`,
  pcTotal: (n) => `三个实验室共 ${n} 台电脑`,
  pcBook: "预约电脑",
  mapViews: { world: "世界", indonesia: "印度尼西亚" },
  nationalPartners: "国内合作伙伴",
  intlPartners: "国际合作伙伴",
  partnersCount: (n) => `${n} 个合作伙伴`,
  countries: (n) => `${n} 个国家`,
  fromUgm: (km) => `距日惹 ${km} 公里`,
  wheelHint: "按住 Ctrl 并滚动鼠标以缩放地图",
  clusterHint: "点击查看在印度尼西亚的分布",
  website: "官方网站",
  ugmNode: "网络中心",
};

const I18N_JA = {
  nasional: "国内",
  internasional: "国際",
  highlight: "ハイライト",
  archive: { project: "プロジェクト一覧", research: "研究・出版物一覧", pengabdian: "社会貢献活動一覧" },
  entries: (n) => `${n} 件`,
  prev: "前へ",
  next: "次へ",
  detail: "もっと見る",
  empty: "このカテゴリにはまだデータがありません。",
  stats: { project: "プロジェクト", research: "出版物", pengabdian: "社会貢献", partners: "パートナー" },
  sync: {
    loading: "データを同期中…",
    live: "データ同期済み",
    partial: (n) => `${n}/7 件のデータを同期 · 残りは内蔵データ`,
    offline: "内蔵データを表示中",
  },
  about: "概要",
  aboutTitle: "KBK Geodesi — ガジャ・マダ大学工学部 測地工学科",
  aboutText:
    "測地学専門分野グループ（KBK Geodesi）は、幾何測地学、地球ダイナミクス、物理測地学、水路測量、工学測量の研究と技術開発を担っています。空間研究、変形モニタリング、海洋境界の地図化、高精度な工学測量を通じて、国内外における天然資源管理、防災・減災、持続可能なインフラ整備を支えています。",
  areas: "専門分野",
  chair: "KBK代表",
  head: "研究室長",
  members: "メンバー",
  profile: "プロフィール",
  kbkUnit: "KBK Geodesi",
  kbkScope: "専門分野",
  welcome: "ようこそ",
  ctaProfile: "概要と組織",
  ctaFacility: "研究室設備",
  seeStructure: "もっと見る",
  latest: "最新の活動",
  partnersTitle: "連携パートナー",
  seeMap: "もっと見る",
  facilityOpen: "写真と説明を見る",
  training: {
    title: "研修",
    badge: "準備中",
    desc: "学生・行政機関・企業向けの KBK Geodesi 研修プログラムを準備中です。日程、テーマ、申込方法はこのページでお知らせします。",
    note: "近日公開",
  },
  photoCount: (n) => `写真 ${n} 枚`,
  pcTotal: (n) => `3つの研究室に計 ${n} 台のPC`,
  pcBook: "PCを予約",
  mapViews: { world: "世界", indonesia: "インドネシア" },
  nationalPartners: "国内パートナー",
  intlPartners: "海外パートナー",
  partnersCount: (n) => `${n} パートナー`,
  countries: (n) => `${n} か国`,
  fromUgm: (km) => `ジョグジャカルタから ${km} km`,
  wheelHint: "Ctrl キーを押しながらスクロールすると地図を拡大・縮小できます",
  clusterHint: "クリックしてインドネシア国内の分布を表示",
  website: "公式サイト",
  ugmNode: "ネットワークの拠点",
};

// Kunci baru untuk keempat bahasa
const I18N_NEW = {
  id: {
    fromUgm: (km) => `${km} km dari Yogyakarta`,
    langName: "Bahasa Indonesia",
    filter: { sort: "Urutkan", newest: "Terbaru", oldest: "Terlama", year: "Tahun", allYears: "Semua tahun" },
    portfolio: {
lead: "Penanggung jawab",
theme: "Tema kepakaran & SDM",
projects: "Proyek",
outputs: "Luaran terpilih",
facilities: "Laboratorium & alat",
partners: "Mitra & lokasi",
outcomes: "Outcome & dampak",
synergy: "Peluang sinergi",
more: "Lihat rincian",
empty: "Portofolio sedang ditinjau dan akan segera ditayangkan.",
count: (n) => `${n} grup riset`,
period: "Periode",
related: "Kegiatan terkait",
all: "Semua",
    },
    stats_public: {
      visits_today: "kunjungan hari ini",
      visits_30d: "kunjungan 30 hari terakhir",
      visits_total: "total kunjungan",
      views_30d: "halaman dilihat (30 hari)",
      views_total: "total halaman dilihat",
      since: (d) => `sejak ${d}`,
    },
  },
  en: {
    fromUgm: (km) => `${km} km from Yogyakarta`,
    langName: "English",
    filter: { sort: "Sort", newest: "Newest", oldest: "Oldest", year: "Year", allYears: "All years" },
    portfolio: {
lead: "Lead",
theme: "Expertise & team",
projects: "Projects",
outputs: "Selected outputs",
facilities: "Laboratory & equipment",
partners: "Partners & sites",
outcomes: "Outcomes & impact",
synergy: "Synergy opportunities",
more: "Show details",
empty: "The portfolio is under review and will be published soon.",
count: (n) => `${n} research groups`,
period: "Period",
related: "Related activities",
all: "All",
    },
    stats_public: {
      visits_today: "visits today",
      visits_30d: "visits in the last 30 days",
      visits_total: "total visits",
      views_30d: "page views (30 days)",
      views_total: "total page views",
      since: (d) => `since ${d}`,
    },
  },
  zh: {
    langName: "中文",
    filter: { sort: "排序", newest: "最新", oldest: "最早", year: "年份", allYears: "全部年份" },
    portfolio: {
lead: "负责人",
theme: "专业方向与团队",
projects: "项目",
outputs: "代表性成果",
facilities: "实验室与设备",
partners: "合作伙伴与地点",
outcomes: "成效与影响",
synergy: "协同机会",
more: "查看详情",
empty: "研究组合正在审核中，即将发布。",
count: (n) => `${n} 个研究团队`,
period: "期间",
related: "相关活动",
all: "全部",
    },
    stats_public: {
      visits_today: "今日访问",
      visits_30d: "近 30 天访问",
      visits_total: "总访问量",
      views_30d: "页面浏览（30 天）",
      views_total: "总页面浏览",
      since: (d) => `自 ${d} 起`,
    },
  },
  ja: {
    langName: "日本語",
    filter: { sort: "並べ替え", newest: "新しい順", oldest: "古い順", year: "年", allYears: "すべての年" },
    portfolio: {
lead: "代表者",
theme: "専門分野・チーム",
projects: "プロジェクト",
outputs: "主な成果",
facilities: "研究室・機器",
partners: "パートナー・実施地",
outcomes: "アウトカム・インパクト",
synergy: "連携の可能性",
more: "詳細を表示",
empty: "ポートフォリオは確認中で、まもなく公開されます。",
count: (n) => `${n} 研究グループ`,
period: "期間",
related: "関連する活動",
all: "すべて",
    },
    stats_public: {
      visits_today: "本日の訪問",
      visits_30d: "過去30日間の訪問",
      visits_total: "累計訪問数",
      views_30d: "ページビュー（30日間）",
      views_total: "累計ページビュー",
      since: (d) => `${d}から`,
    },
  },
};

I18N.zh = I18N_ZH;
I18N.ja = I18N_JA;
for (const l of LANGS) Object.assign(I18N[l], I18N_NEW[l] || {});
const T = () => I18N[state.lang] || I18N.id;

// Banner tab dalam 4 bahasa (dapat ditimpa admin lewat tabel site_texts)
for (const [tab, v] of Object.entries({"home": {"zh": "首页", "ja": "ホーム"}, "project": {"zh": "研究项目", "ja": "研究プロジェクト", "desc_zh": "地理空间研究项目：形变监测、海岸与水文测绘以及参考基础设施。", "desc_ja": "変形モニタリング、沿岸・水路マッピング、基準インフラに関する地理空間研究プロジェクト。"}, "research": {"zh": "研究与出版物", "ja": "研究・出版物", "desc_zh": "几何大地测量、地球动力学、物理大地测量、水文测量和工程测量领域的国内外出版物。", "desc_ja": "幾何測地学、地球ダイナミクス、物理測地学、水路測量、工学測量分野の国内外の出版物。"}, "pengabdian": {"zh": "社会服务", "ja": "社会貢献活動", "desc_zh": "将大地测量专业知识应用于社区赋能、防灾减灾、空间规划和海洋合作。", "desc_ja": "測地学の専門知識を地域社会の支援、防災・減災、空間計画、海洋協力に活用しています。"}, "portofolio": {"zh": "研究组合", "ja": "研究ポートフォリオ", "desc_zh": "KBK Geodesi 研究团队 2022–2026 年概况：专业主题、项目、成果、合作伙伴与影响。", "desc_ja": "KBK Geodesi研究グループのポートフォリオ（2022〜2026年）：専門テーマ、プロジェクト、成果、パートナー、インパクト。", "id": "Portofolio Riset", "en": "Research Portfolio", "desc_id": "Peta portofolio grup riset KBK Geodesi 2022–2026: tema kepakaran, proyek, luaran, mitra, dan dampak.", "desc_en": "Research group portfolio of KBK Geodesi, 2022–2026: expertise themes, projects, outputs, partners, and impact."}, "profile": {"zh": "简介与合作伙伴", "ja": "概要・パートナー", "desc_zh": "KBK Geodesi 概况、负责人与三个实验室，以及国内外合作伙伴网络。", "desc_ja": "KBK Geodesiの概要、代表者と3つの研究室、国内外のパートナーネットワーク。"}, "fasilitas": {"zh": "实验室设施", "ja": "研究室設備", "desc_zh": "野外测量仪器、水文测深系统、参考站和空间计算设施。", "desc_ja": "野外測量機器、水路測深システム、基準局、空間情報処理設備。"}}))
  TAB_BANNERS[tab] = { ...(TAB_BANNERS[tab] || {}), ...v };

// Terjemahan zh/ja untuk data bawaan (dipakai sebelum/ tanpa basis data)
(function applyBuiltinTranslations(TRX) {
  for (const f of FACILITIES_DATA) {
    if (f.title) { f.title_id = f.title_en = f.title; delete f.title; }
    const t = TRX.facilities[f.id];
    if (!t) continue;
    for (const l of ["zh", "ja"]) {
      f[`title_${l}`] = t.title[l];
      f[`desc_${l}`] = t.description[l];
      f[`how_${l}`] = t.how[l];
      f[`uses_${l}`] = t.uses[l];
    }
  }
  const people = [ORGANIZATION_DATA.chair, ...ORGANIZATION_DATA.labs.flatMap((lab) => [lab.head, ...lab.members])];
  for (const p of people) Object.assign(p, { focus_zh: TRX.focus[p.focus_en]?.zh, focus_ja: TRX.focus[p.focus_en]?.ja });
  ORGANIZATION_DATA.labs.forEach((lab, i) => {
    lab.labName_zh = TRX.labs[i]?.name.zh;
    lab.labName_ja = TRX.labs[i]?.name.ja;
    Object.assign(EXPERTISE_AREAS[i], { zh: TRX.labs[i]?.area.zh, ja: TRX.labs[i]?.area.ja });
  });
})({"facilities": {"total-station": {"title": {"zh": "全站仪", "ja": "トータルステーション"}, "description": {"zh": "用于地形、地籍和工程测量的高精度电子测角测距。", "ja": "地形・地籍・工学測量のための高精度な電子測角・測距。"}, "how": {"zh": "全站仪照准目标点上的棱镜，利用电磁波测距（EDM）测量水平角、竖直角和斜距，并由这三个量直接计算出点的三维坐标。", "ja": "トータルステーションは目標点のプリズムを視準し、光波測距（EDM）で水平角・鉛直角・斜距離を測定します。これら3つの値から点の3次元座標が直接計算されます。"}, "uses": {"zh": ["地形与细部测图", "桥梁和建筑物形变监测", "荷载试验与施工放样"], "ja": ["地形・細部測量", "橋梁・建物の変形モニタリング", "載荷試験・施工時の杭打ち"]}}, "gnss": {"title": {"zh": "GNSS 接收机", "ja": "GNSS受信機"}, "description": {"zh": "多频卫星信号接收机，用于精密定位、控制网和形变研究。", "ja": "精密測位、基準点網、変形研究のための多周波衛星受信機。"}, "how": {"zh": "接收机跟踪至少四颗 GNSS 卫星（GPS、GLONASS、Galileo、北斗）。根据到各卫星的距离计算天线的三维位置；载波相位观测可使精度达到毫米级。", "ja": "受信機は少なくとも4機のGNSS衛星（GPS、GLONASS、Galileo、BeiDou）を追尾します。各衛星までの距離からアンテナの3次元位置を求め、搬送波位相観測によりミリメートル級の精度が得られます。"}, "uses": {"zh": ["大地控制网", "活动断层与地壳形变监测", "用于快速测图的 RTK 测量"], "ja": ["測地基準点網", "活断層・地殻変動モニタリング", "迅速な地図作成のためのRTK測量"]}}, "cors": {"title": {"zh": "CORS 连续运行参考站", "ja": "CORS（連続観測基準局）"}, "description": {"zh": "连续运行参考站，提供定位数据并用于地壳动力学分析。", "ja": "測位データの提供と地殻ダイナミクス解析のための連続観測基準局。"}, "how": {"zh": "永久安装的 GNSS 天线全天候记录数据。数据实时传输至服务器，为外业用户生成实时改正（NTRIP/RTK），同时构建揭示构造运动的位置时间序列。", "ja": "恒久的に設置されたGNSSアンテナが24時間データを記録します。データはサーバーに送られ、現場の利用者向けのリアルタイム補正（NTRIP/RTK）を生成すると同時に、地殻変動を示す位置時系列を構築します。"}, "uses": {"zh": ["用于测量的 RTK 改正服务", "用于地球动力学的位置时间序列", "局部参考框架"], "ja": ["測量向けRTK補正サービス", "地球ダイナミクスのための位置時系列", "ローカル基準座標系"]}}, "tls": {"title": {"zh": "地面激光扫描仪", "ja": "地上型レーザースキャナー"}, "description": {"zh": "高密度静态激光扫描，获取建筑、桥梁和文化遗产的三维点云。", "ja": "建物・橋梁・文化財の3次元点群を取得する高密度の静的レーザースキャン。"}, "how": {"zh": "扫描仪在三脚架上旋转，向各个方向发射激光脉冲。每个回波成为一个带坐标的点，数以百万计的点构成三维点云。多个测站通过公共标靶进行拼接（配准）。", "ja": "スキャナーは三脚上で回転しながら全方向にレーザーパルスを照射します。各反射が座標付きの1点となり、数百万点が3次元点群を形成します。複数の設置位置のデータは共通ターゲットを用いて統合（レジストレーション）されます。"}, "uses": {"zh": ["建筑物和车站的竣工三维模型", "文化遗产记录", "结构形变分析"], "ja": ["建物・駅の竣工3次元モデル", "文化財の記録", "構造物の変形解析"]}}, "slam": {"title": {"zh": "SLAM 激光雷达", "ja": "SLAM LiDAR"}, "description": {"zh": "基于 SLAM 的移动测图，用于复杂多变环境的三维扫描。", "ja": "複雑で変化する環境の3次元スキャンのためのSLAMベースの移動計測。"}, "how": {"zh": "扫描仪由人员携带移动。SLAM（同步定位与建图）算法在估计设备轨迹的同时，利用激光雷达数据构建三维地图，无需依赖 GNSS——适用于室内、隧道和森林。", "ja": "スキャナーを持って移動しながら計測します。SLAM（自己位置推定と地図作成の同時実行）アルゴリズムが機器の軌跡を推定しつつLiDARデータから3次元地図を構築するため、GNSSに依存せず、屋内・トンネル・森林に最適です。"}, "uses": {"zh": ["室内与隧道测图", "资产与管线普查", "大范围快速测量"], "ja": ["屋内・トンネルのマッピング", "資産・ユーティリティの台帳整備", "広域の迅速な測量"]}}, "sbes": {"title": {"zh": "单波束测深仪", "ja": "シングルビーム音響測深機"}, "description": {"zh": "单通道声学测深，获取浅水至近岸水域的水深和水下地形剖面。", "ja": "浅海から沿岸域の水深と海底地形断面を得るシングルチャンネル音響測深。"}, "how": {"zh": "船底换能器向水底垂直发射单个声脉冲。水深由脉冲往返时间计算（d = v × t / 2），每个测深点的位置同时由 GNSS 记录。", "ja": "船底のトランスデューサーが水底に向けて真下に1本の音響パルスを発信します。水深はパルスの往復時間から計算され（d = v × t / 2）、各測深点の位置はGNSSで同時に記録されます。"}, "uses": {"zh": ["河流、水库和港口测深", "近岸水下地形剖面", "泥沙淤积与侵蚀研究"], "ja": ["河川・ダム湖・港湾の測深", "沿岸域の海底地形断面", "堆砂・侵食の研究"]}}, "mbes": {"title": {"zh": "多波束测深仪", "ja": "マルチビーム音響測深機"}, "description": {"zh": "多波束条带测深，实现宽覆盖水下地形测量与海底特征识别。", "ja": "広範囲の海底地形測量と海底性状把握のためのマルチビーム（スワス）測深。"}, "how": {"zh": "数百个声波束在船下同时呈扇形发射。每次发射获得宽度为水深数倍的一条测深条带，从而实现水底全覆盖测图。", "ja": "数百本の音響ビームが船の下に扇状に同時発信されます。1回の発信で水深の数倍の幅の測深帯が得られ、水底を全面的にマッピングできます。"}, "uses": {"zh": ["精细水下地形图", "航道与水下结构物检测", "海底特征识别（后向散射）"], "ja": ["詳細な海底地形図", "航路・水中構造物の点検", "海底性状の把握（後方散乱）"]}}}, "focus": {"GNSS/GPS, Geometric Geodesy, Geodynamics, Deformation Monitoring": {"zh": "GNSS/GPS、几何大地测量、地球动力学、形变监测", "ja": "GNSS/GPS、幾何測地学、地球ダイナミクス、変形モニタリング"}, "Geodetic Deformation Analysis, Geomatics Engineering, Geodynamics": {"zh": "大地形变分析、测绘工程、地球动力学", "ja": "測地学的変形解析、ジオマティクス工学、地球ダイナミクス"}, "GNSS/GPS, Geometric Geodesy, Geodynamics, Deformation": {"zh": "GNSS/GPS、几何大地测量、地球动力学、形变", "ja": "GNSS/GPS、幾何測地学、地球ダイナミクス、変形"}, "Geodetic Positioning, CORS/GNSS Infrastructure, Deformation": {"zh": "大地定位、CORS/GNSS 基础设施、形变", "ja": "測地測位、CORS/GNSSインフラ、変形"}, "InSAR, Satellite Geodesy GNSS, Earthquake Physics, Active Faults": {"zh": "InSAR、GNSS 卫星大地测量、地震物理、活动断层", "ja": "InSAR、GNSS衛星測地学、地震物理学、活断層"}, "Hydrographic Survey, Hydrospatial, Applied Geomatics": {"zh": "水文测量、水域空间信息、应用测绘", "ja": "水路測量、水域空間情報、応用ジオマティクス"}, "Geoid & Gravity Modeling, Coastal & Marine Geodesy": {"zh": "大地水准面与重力建模、海岸与海洋大地测量", "ja": "ジオイド・重力モデリング、沿岸・海洋測地学"}, "Oceanography & Atmosphere, Marine & Coastal Geomatics": {"zh": "海洋学与大气、海洋与海岸测绘", "ja": "海洋学・大気、海洋・沿岸ジオマティクス"}, "Geospatial Law of the Sea, Maritime Boundaries, Ocean Affairs": {"zh": "海洋法的地理空间问题、海洋边界、海洋事务", "ja": "海洋法の地理空間的側面、海洋境界、海洋問題"}, "Hydrography & Marine Spatial Mapping": {"zh": "水文测量与海洋空间制图", "ja": "水路測量・海洋空間マッピング"}, "Engineering Survey, Deformation Monitoring, Cadastre": {"zh": "工程测量、形变监测、地籍", "ja": "工学測量、変形モニタリング、地籍"}, "Engineering & Structural Deformation Survey, Control Networks": {"zh": "工程与结构形变测量、控制网", "ja": "工学・構造物変形測量、基準点網"}, "Geomatics Engineering, Geodetic Survey & Spatial Analysis": {"zh": "测绘工程、大地测量与空间分析", "ja": "ジオマティクス工学、測地測量・空間解析"}, "Geomatics Engineering, Terrestrial & Engineering Survey": {"zh": "测绘工程、地面测量与工程测量", "ja": "ジオマティクス工学、地上測量・工学測量"}}, "labs": [{"name": {"zh": "大地测量、几何与物理大地测量实验室", "ja": "測地学・幾何測地学・物理測地学研究室"}, "area": {"zh": "大地测量学、地球动力学与物理大地测量学", "ja": "測地学・地球ダイナミクス・物理測地学"}}, {"name": {"zh": "水文测量实验室", "ja": "水路測量研究室"}, "area": {"zh": "水文测量", "ja": "水路測量（ハイドログラフィー）"}}, {"name": {"zh": "工程测量实验室", "ja": "工学測量研究室"}, "area": {"zh": "工程测量", "ja": "工学測量"}}]});

// =====================================================================
// 3. State
// =====================================================================
const state = {
  lang: "id",
  activeMainTab: "home",
  activeSubTab: {
    project: "nasional",
    research: "nasional",
    pengabdian: "nasional",
  },
  highlightIndex: {
    projectNas: 0,
    projectInt: 0,
    researchNas: 0,
    researchInt: 0,
    pengabdianNas: 0,
    pengabdianInt: 0,
  },
  archivePage: {
    projectNas: 1,
    projectInt: 1,
    researchNas: 1,
    researchInt: 1,
    pengabdianNas: 1,
    pengabdianInt: 1,
  },
  data: {
    projectNas: [...FALLBACK_DATA.projectNas],
    projectInt: [...FALLBACK_DATA.projectInt],
    researchNas: [...FALLBACK_DATA.researchNas],
    researchInt: [...FALLBACK_DATA.researchInt],
    pengabdianNas: [...FALLBACK_DATA.pengabdianNas],
    pengabdianInt: [...FALLBACK_DATA.pengabdianInt],
  },
  sortMode: {},
  yearFilter: {},
  view: {},
  syncCount: null,
  texts: {},
  portfolios: [],
  pfLead: "",
  pubStats: null,
  rawActivities: null,
};

const HIGHLIGHT_MAX = 5;
const ARCHIVE_PER_PAGE = 6;
const REDUCED_MOTION =
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const COLORS = { navy: "#003366", gold: "#F2A900", teal: "#0f766e" };

// =====================================================================
// 4. Utilitas
// =====================================================================
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
const pad2 = (n) => String(n).padStart(2, "0");

// Ambil teks sesuai bahasa aktif dari objek {id, en, zh, ja}; cadangan: en → id.
const hasVal = (v) => (Array.isArray(v) ? v.length > 0 : !!v);
function tx(o) {
  if (!o) return "";
  if (typeof o === "string") return o;
  for (const l of [state.lang, "en", "id"]) if (hasVal(o[l])) return o[l];
  return "";
}
// Sama seperti tx(), untuk objek berkolom datar: focus_id, focus_en, focus_zh, focus_ja
const pick = (obj, base) =>
  tx({ id: obj[`${base}_id`], en: obj[`${base}_en`], zh: obj[`${base}_zh`], ja: obj[`${base}_ja`] });
// Teks yang bisa diubah admin (tabel site_texts); jika kosong pakai bawaan
const siteText = (key, fallback) => tx(state.texts[key]) || fallback;

// Pengganti atribut onerror="..." (dilarang oleh Content-Security-Policy)
document.addEventListener(
  "error",
  (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    switch (img.dataset.fallback) {
      case "avatar":
        return avatarFallback(img);
      case "logo":
        return logoNext(img);
      case "remove":
        return img.remove();
      case "hide":
        img.style.display = "none";
        return;
      case "fade":
        img.style.opacity = "0";
        return;
      case "brand":
        img.style.display = "none";
        if (img.nextElementSibling) img.nextElementSibling.style.display = "grid";
        return;
    }
  },
  true,
);

function cleanCell(val) {
  return String(val || "")
    .replace(/^"+|"+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function initialsOf(name) {
  const core = String(name)
    .split(",")[0]
    .split(/\s+/)
    .filter((w) => w && !w.includes(".") && /^[A-Z]/.test(w));
  const letters = core.length ? core : String(name).split(/\s+/);
  return (
    (letters[0]?.[0] || "") +
    (letters.length > 1 ? letters[letters.length - 1][0] : "")
  );
}

function distanceKm(a, b) {
  const R = 6371,
    rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad,
    dLon = (b.lon - a.lon) * rad;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * rad) *
      Math.cos(b.lat * rad) *
      Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

function logoFallback(img) {
  const s = document.createElement("span");
  s.className = "logo-fallback";
  s.textContent = img.dataset.label || img.alt;
  img.replaceWith(s);
}

function avatarFallback(img) {
  const d = document.createElement("div");
  d.className = `${img.dataset.cls} avatar-fallback`;
  d.textContent = img.dataset.initials || "";
  img.replaceWith(d);
}

function avatar(person, cls) {
  return `<img src="${esc(person.photo)}" alt="${esc(person.name)}" loading="lazy"
                  class="${cls} object-cover object-top bg-slate-100 shrink-0"
                  data-cls="${cls}" data-initials="${esc(initialsOf(person.name))}" data-fallback="avatar">`;
}

// Garis kontur dekoratif (motif topografi)
function contourSVG(opts) {
  const { w = 400, h = 300 } = opts;
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" class="absolute inset-0 w-full h-full" aria-hidden="true">${contourPaths(opts)}</svg>`;
}

function contourPaths({
  w = 400,
  h = 300,
  cx = 0.7,
  cy = 0.45,
  rings = 10,
  seed = 1,
  stroke = "#ffffff",
  opacity = 1,
}) {
  let paths = "";
  const step = (Math.max(w, h) / rings) * 0.8;
  for (let r = 1; r <= rings; r++) {
    const base = r * step;
    let d = "";
    const N = 90;
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2;
      const wob =
        1 +
        0.1 * Math.sin(3 * a + seed + r * 0.35) +
        0.05 * Math.sin(5 * a + seed * 1.7 - r * 0.2) +
        0.03 * Math.cos(7 * a + seed * 0.6);
      const x = cx * w + Math.cos(a) * base * wob;
      const y = cy * h + Math.sin(a) * base * wob * 0.78;
      d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    paths += `<path d="${d}Z"/>`;
  }
  return `<g fill="none" stroke="${stroke}" stroke-width="1" opacity="${opacity}">${paths}</g>`;
}

// ---------------------------------------------------------------------
// Ilustrasi kegiatan (dipakai di Highlight & modal detail)
// Jika spreadsheet punya kolom Gambar/Foto, foto asli yang tampil.
// Jika tidak, ilustrasi digambar sesuai tema kegiatan.
// ---------------------------------------------------------------------
function normalizeImageUrl(url) {
  const u = cleanCell(url);
  if (!/^https?:\/\//i.test(u)) return "";
  const drive = u.match(
    /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/,
  );
  if (drive)
    return `https://lh3.googleusercontent.com/d/${drive[1]}=w1200`;
  return u;
}

function themeOf(item) {
  const t = `${item.title} ${item.venue}`.toLowerCase();
  if (/geoid|gaya ?berat|gravit|densitas/.test(t)) return "geoid";
  if (
    /jembatan|bridge|total station|uji beban|pipeline|lidar|laser|mrt|struktur|bangunan/.test(
      t,
    )
  )
    return "engineering";
  if (
    /gnss|gps|cors|inacors|deformasi|strain|regangan|sesar|fault|gempa|earthquake|tectonic|tektonik|seismi|insar|viscoelastic|hazard|penentuan posisi|positioning/.test(
      t,
    )
  )
    return "gnss";
  if (
    /hidrograf|pesisir|abrasi|batimetri|bathymetr|coastal|echosounder/.test(
      t,
    )
  )
    return "hydro";
  if (
    /maritim|maritime|batas|boundar|fisheries|south china sea|vietnam|law of the sea|cooperation|mobility|e-training/.test(
      t,
    )
  )
    return "maritime";
  if (
    /peta|pemetaan|mapping|topografi|jalan|webgis|sistem informasi|kependudukan|banjir|longsor|mitigasi|visualisasi/.test(
      t,
    )
  )
    return "mapping";
  return "survey";
}

// Foto bebas lisensi per tema kegiatan (diputar agar tidak berulang)
const THEME_PHOTOS = {
  gnss: ["gnssRtk", "corsA", "gnssMonument"],
  geoid: ["geoid", "gravity"],
  hydro: ["multibeamUsgs", "surveyShip", "echoSounding"],
  maritime: ["surveyShip", "echoSounding", "multibeamTransducer"],
  engineering: ["tlsBridge", "totalStation"],
  mapping: ["gnssRtk", "totalStation"],
  survey: ["totalStation", "gnssRtk"],
};

function activityPhoto(item, idx = 0) {
  if (item.image) return { src: item.image, credit: "" };
  const list = THEME_PHOTOS[themeOf(item)] || THEME_PHOTOS.survey;
  return FREE_PHOTOS[list[idx % list.length]];
}

// Foto kegiatan; latar kontur tetap tampil bila foto gagal dimuat
function activityIllustration(item, idx = 0) {
  const p = activityPhoto(item, idx);
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" class="absolute inset-0 w-full h-full" aria-hidden="true">
              <rect width="400" height="300" fill="#003366"/>${contourPaths({ w: 400, h: 300, cx: 0.8, cy: 0.3, rings: 9, seed: idx + 1, opacity: 0.15 })}
          </svg>
          <img src="${esc(p.src)}" alt="${esc(item.title)}" class="absolute inset-0 w-full h-full object-cover" loading="lazy" data-fallback="remove">
          ${p.credit ? `<span class="absolute top-3 right-3 text-[10px] bg-[#0f172a]/60 text-white/85 px-2 py-0.5 rounded">${esc(p.credit)}</span>` : ""}`;
}

// =====================================================================
// 5. CSV & sinkronisasi Google Sheets
// =====================================================================
// Data dibaca dari Supabase memakai kunci "anon" yang memang publik.
// Keamanan dijamin oleh Row Level Security: pengunjung hanya bisa membaca baris
// yang published = true, dan tidak bisa menulis apa pun.
const hasRemote = () =>
  /^https:\/\/[^/\s]+$/.test(CONFIG.supabaseUrl || "") && !!CONFIG.supabaseAnonKey;

async function sbSelect(table, query) {
  const key = CONFIG.supabaseAnonKey;
  const headers = { apikey: key };
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
  const res = await fetch(`${CONFIG.supabaseUrl}/rest/v1/${table}?${query}`, {
    headers,
    cache: "no-store",
    credentials: "omit",
  });
  if (!res.ok) throw new Error(`${table}: HTTP ${res.status}`);
  return res.json();
}

async function sbRpc(fn, args = {}) {
  const key = CONFIG.supabaseAnonKey;
  const headers = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
  const res = await fetch(`${CONFIG.supabaseUrl}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers,
    body: JSON.stringify(args),
    cache: "no-store",
    credentials: "omit",
    keepalive: true,
  });
  if (!res.ok) throw new Error(`${fn}: HTTP ${res.status}`);
  const t = await res.text();
  return t ? JSON.parse(t) : null;
}

// -------------------------------------------------------------------
// Statistik pengunjung anonim (lihat supabase/migrations/20261210000000_site_stats.sql)
//   Tanpa cookie dan tanpa ID pengunjung. "Kunjungan" = satu sesi tab (sessionStorage).
//   Do Not Track / Global Privacy Control dihormati: tidak ada yang dikirim.
// -------------------------------------------------------------------
const TRACK_OFF = (() => {
  try {
    return navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl === true;
  } catch (_e) {
    return false;
  }
})();
let lastTracked = "";
function trackView(page) {
  if (TRACK_OFF || !hasRemote() || !page || page === lastTracked) return;
  lastTracked = page;
  let isNew = false;
  try {
    if (!sessionStorage.getItem("kbk-visit")) {
      sessionStorage.setItem("kbk-visit", "1");
      isNew = true;
    }
  } catch (_e) {}
  const w = window.innerWidth;
  const coarse = window.matchMedia?.("(pointer: coarse)").matches;
  const device = w < 768 ? "mobile" : coarse && w < 1200 ? "tablet" : "desktop";
  let ref = null;
  if (isNew && document.referrer) {
    try {
      const u = new URL(document.referrer);
      if (u.host !== location.host) ref = u.hostname;
    } catch (_e) {}
  }
  sbRpc("track_visit", { p_page: page, p_lang: state.lang, p_device: device, p_ref: ref, p_new_visit: isNew }).catch(() => {});
}

// Angka publik yang dipilih admin, ditampilkan di bagian bawah footer
async function loadPublicStats() {
  if (!hasRemote()) return;
  try {
    state.pubStats = await sbRpc("public_stats");
  } catch (_e) {
    state.pubStats = null;
  }
  renderFooterStats();
}
function renderFooterStats() {
  const row = document.querySelector("footer .pt-6");
  if (!row) return;
  let box = document.getElementById("footer-stats");
  const st = state.pubStats;
  if (!st || !st.enabled) {
    box?.remove();
    return;
  }
  const L = T().stats_public;
  const nf = new Intl.NumberFormat({ id: "id-ID", en: "en-US", zh: "zh-CN", ja: "ja-JP" }[state.lang] || "id-ID");
  const parts = [];
  for (const k of ["visits_today", "visits_30d", "visits_total", "views_30d", "views_total"])
    if (st[k] != null) parts.push(`<span class="whitespace-nowrap"><strong class="text-white/90 font-semibold tabular">${nf.format(st[k])}</strong> ${esc(L[k])}</span>`);
  if (!parts.length) {
    box?.remove();
    return;
  }
  if (!box) {
    box = document.createElement("div");
    box.id = "footer-stats";
    box.className = "w-full flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-blue-100/70 order-first pb-3 mb-1 border-b border-white/5";
    row.prepend(box);
  }
  const since = st.since ? new Date(`${st.since}T00:00:00`).toLocaleDateString(nf.resolvedOptions().locale, { month: "long", year: "numeric" }) : "";
  box.innerHTML = `<i class="fa-solid fa-chart-simple text-[#F2A900]" aria-hidden="true"></i>${parts.join('<span aria-hidden="true" class="opacity-40">·</span>')}${
    since && st.visits_total != null ? `<span class="opacity-70">(${esc(L.since(since))})</span>` : ""
  }`;
}

const flatI18n = (target, base, o) => {
  for (const l of LANGS) target[`${base}_${l}`] = (o && o[l]) || "";
  return target;
};

function localizeActivities() {
  if (!state.rawActivities) return;
  const next = {};
  for (const k of Object.keys(state.data)) next[k] = [];
  for (const r of state.rawActivities) {
    const key = getCategoryKey(r.category, r.scope);
    if (!next[key]) continue;
    const year = r.year || new Date().getFullYear();
    next[key].push({
      id: r.id,
      year,
      yearLabel: r.year_label || String(year),
      title: tx(r.title),
      author: r.authors || "KBK Geodesi FT UGM",
      venue: tx(r.venue),
      link: r.link || "",
      abstract: tx(r.abstract),
      method: tx(r.method),
      result: tx(r.result),
      image: normalizeImageUrl(r.image_url || ""),
      isHighlight: !!r.is_highlight,
      highlightRank: r.highlight_rank ?? 100,
      category: r.category,
      portfolioId: r.portfolio_id || null,
    });
  }
  Object.assign(state.data, next);
}

function applyOrganization(labs, people) {
  if (!labs.length) return;
  const person = (p) =>
    flatI18n(
      { name: p.name, photo: p.photo_url || "", profileUrl: p.profile_url || "https://geodesi.ugm.ac.id/dosen/" },
      "focus",
      p.focus,
    );
  const chair = people.find((p) => p.role === "chair");
  if (chair) ORGANIZATION_DATA.chair = person(chair);
  ORGANIZATION_DATA.labs = labs.map((l) => {
    const head = people.find((p) => p.role === "head" && p.lab_id === l.id);
    return {
      ...flatI18n({}, "labName", l.name),
      head: head ? person(head) : null,
      members: people.filter((p) => p.role === "member" && p.lab_id === l.id).map(person),
    };
  });
  EXPERTISE_AREAS.splice(0, EXPERTISE_AREAS.length, ...labs.map((l) => ({ ...l.area })));
}

function applyFacilities(rows) {
  if (!rows.length) return;
  const list = rows.map((f) => {
    const o = {
      id: f.slug,
      icon: f.icon,
      photos: (Array.isArray(f.photos) ? f.photos : []).filter((p) => p && /^https:\/\//.test(p.src)),
    };
    flatI18n(o, "title", f.title);
    flatI18n(o, "desc", f.description);
    flatI18n(o, "how", f.how);
    for (const l of LANGS)
      o[`uses_${l}`] = String((f.uses && f.uses[l]) || "")
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
    if (!o.photos.length) o.photos = [FREE_PHOTOS.totalStation];
    return o;
  });
  FACILITIES_DATA.splice(0, FACILITIES_DATA.length, ...list);
  for (const k of Object.keys(facilityPhotoCache)) delete facilityPhotoCache[k];
}

function applyPartners(rows) {
  if (!rows.length) return;
  const list = rows.map((p) => {
    let host = "";
    try {
      host = p.url ? new URL(p.url).hostname : "";
    } catch (_e) {}
    return {
      id: p.slug,
      name: p.name,
      fullName: p.full_name,
      url: p.url || "",
      logos: [LOGO_DIR + p.slug + ".png", p.logo_url, host && favicon(host)].filter(Boolean),
      lon: Number(p.lon),
      lat: Number(p.lat),
      locationLabel: p.location_label || "",
      country: p.country || "",
      label: Array.isArray(p.label_pos) ? p.label_pos : [10, -8, "start"],
      group: p.grp,
    };
  });
  NATIONAL_PARTNERS.splice(0, NATIONAL_PARTNERS.length, ...list.filter((p) => p.group === "national"));
  INTERNATIONAL_PARTNERS.splice(0, INTERNATIONAL_PARTNERS.length, ...list.filter((p) => p.group !== "national"));
  ALL_PARTNERS.splice(0, ALL_PARTNERS.length, ...list);
}

async function loadRemoteData() {
  if (!hasRemote()) {
    state.syncCount = 0;
    renderSyncIndicator();
    return;
  }
  const P = "published=eq.true";
  const jobs = {
    activities: sbSelect("activities", `select=id,category,scope,year,year_label,title,authors,venue,link,abstract,method,result,image_url,is_highlight,highlight_rank,portfolio_id&${P}&order=year.desc`),
    labs: sbSelect("labs", `select=id,slug,name,area,sort&${P}&order=sort`),
    people: sbSelect("people", `select=lab_id,role,name,focus,photo_url,profile_url,sort&${P}&order=sort`),
    facilities: sbSelect("facilities", `select=slug,icon,title,description,how,uses,photos,sort&${P}&order=sort`),
    partners: sbSelect("partners", `select=slug,grp,name,full_name,url,logo_url,lon,lat,location_label,country,label_pos,sort&${P}&order=sort`),
    texts: sbSelect("site_texts", "select=key,value"),
    portfolios: sbSelect("portfolios", `select=id,slug,unit,lead_name,theme,projects,outputs,facilities,partners,outcomes,synergy,period,sort&${P}&order=sort`),
  };
  const names = Object.keys(jobs);
  const settled = await Promise.allSettled(Object.values(jobs));
  const R = {};
  settled.forEach((s, i) => {
    if (s.status === "fulfilled" && Array.isArray(s.value)) R[names[i]] = s.value;
    else console.warn("Gagal memuat", names[i], s.reason);
  });
  if (R.activities && R.activities.length) {
    state.rawActivities = R.activities;
    localizeActivities();
  }
  if (R.labs && R.people) applyOrganization(R.labs, R.people);
  if (R.facilities) applyFacilities(R.facilities);
  if (R.partners) applyPartners(R.partners);
  if (R.texts) state.texts = Object.fromEntries(R.texts.map((r) => [r.key, r.value]));
  if (R.portfolios) state.portfolios = R.portfolios;
  state.syncCount = Object.keys(R).length;
  renderAll();
}

function renderSyncIndicator() {
  const el = document.getElementById("data-source-indicator");
  const dot = document.getElementById("sync-dot");
  const s = T().sync;
  let text = s.loading,
    color = "bg-slate-400";
  if (state.syncCount === 7) {
    text = s.live;
    color = "bg-emerald-400";
  } else if (state.syncCount > 0) {
    text = s.partial(state.syncCount);
    color = "bg-amber-400";
  } else if (state.syncCount === 0) {
    text = s.offline;
    color = "bg-amber-400";
  }
  if (el) el.textContent = text;
  if (dot) dot.className = `w-1.5 h-1.5 rounded-full ${color}`;
}

// =====================================================================
// 6. Navigasi, banner, statistik
// =====================================================================
function renderNav() {
  const L = state.lang;
  const pill = (t) =>
    `<button type="button" data-tab="${t.id}" class="tab-link ${state.activeMainTab === t.id ? "active" : ""}">${esc(tx(t.label))}</button>`;
  document.getElementById("nav-desktop").innerHTML =
    TABS.map(pill).join("");
  document.getElementById("footer-nav").innerHTML = TABS.map(
    (t) => `
          <li><a href="#${t.id}" data-tab="${t.id}" class="text-blue-100/85 hover:text-white hover:underline">${esc(tx(t.label))}</a></li>`,
  ).join("");
  document.getElementById("nav-mobile").innerHTML = TABS.map(
    (t) => `
          <button type="button" data-tab="${t.id}" class="mobile-tab ${state.activeMainTab === t.id ? "active" : ""}">
              <span>${esc(tx(t.label))}</span><i class="fa-solid fa-arrow-right text-xs text-slate-300"></i>
          </button>`,
  ).join("");
  document.querySelectorAll("[data-lang]").forEach((b) => {
    const on = b.dataset.lang === L;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", String(on));
  });
}

function renderBanner() {
  const tab = state.activeMainTab;
  const b = TAB_BANNERS[tab];
  if (!b) return;
  const title = siteText(`banner.${tab}.title`, tx(b));
  const desc = siteText(`banner.${tab}.desc`, pick(b, "desc"));
  document.getElementById("page-head").classList.toggle("hidden", tab === "home");
  document.getElementById("page-crumb").textContent = title;
  document.getElementById("section-banner-title").textContent = title;
  document.getElementById("section-banner-desc").textContent = desc;
}

function renderStats() {
  const s = T().stats,
    d = state.data;
  const items = [
    [s.project, d.projectNas.length + d.projectInt.length, "project"],
    [s.research, d.researchNas.length + d.researchInt.length, "research"],
    [s.pengabdian, d.pengabdianNas.length + d.pengabdianInt.length, "pengabdian"],
    [s.partners, ALL_PARTNERS.length, "profile"],
  ];
  const el = document.getElementById("hero-stats");
  if (!el) return;
  el.innerHTML = items
    .map(
      ([label, n, tab]) => `
          <button type="button" data-tab="${tab}" class="stat-card">
              <span class="stat-num tabular">${n}</span>
              <span class="stat-label">${esc(label)}</span>
          </button>`,
    )
    .join("");
}

function applyLanguageTexts() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : state.lang;
  document.querySelectorAll("[data-en]").forEach((el) => {
    el.textContent = el.getAttribute(`data-${state.lang}`) || el.getAttribute("data-en");
  });
}

function closeMobileMenu() {
  document.getElementById("mobile-menu").classList.add("hidden");
  document
    .getElementById("menu-btn")
    .setAttribute("aria-expanded", "false");
  document.querySelector("#menu-btn i").className = "fa-solid fa-bars";
}

function toggleMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  const open = menu.classList.toggle("hidden") === false;
  document
    .getElementById("menu-btn")
    .setAttribute("aria-expanded", String(open));
  document.querySelector("#menu-btn i").className = open
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars";
}

function switchMainTab(tabId, { scroll = true } = {}) {
  if (!TABS.some((t) => t.id === tabId)) tabId = "home";
  state.activeMainTab = tabId;
  document.querySelectorAll(".tab-panel").forEach((p) => {
    const on = p.id === `panel-${tabId}`;
    p.classList.toggle("hidden", !on);
    if (on) {
      p.classList.remove("fade-in");
      void p.offsetWidth;
      p.classList.add("fade-in");
    }
  });
  renderNav();
  renderBanner();
  closeMobileMenu();
  trackView(tabId);
  if (tabId === "profile") requestAnimationFrame(initNetworkMap);
  try {
    history.replaceState(null, "", `#${tabId}`);
  } catch (_e) {}
  if (scroll) {
    const banner = document.getElementById("site-banner");
    const top = banner.offsetTop + banner.offsetHeight;
    if (window.scrollY > top)
      window.scrollTo({
        top,
        behavior: REDUCED_MOTION ? "auto" : "smooth",
      });
  }
}

// =====================================================================
// 7. Tab data: Highlight + Arsip
// =====================================================================
function getCategoryKey(tab, subTab) {
  return `${tab}${subTab === "nasional" ? "Nas" : "Int"}`;
}

function normalizeLeadLecturer(authorStr) {
  const firstPart = cleanCell(authorStr).split(/[•;,/]/)[0] || "";
  return firstPart
    .toLowerCase()
    .replace(
      /\b(prof|dr|ir|st|s\.t|s\.si|mt|m\.t|msc|m\.sc|me|m\.e|phd|ph\.d|d\.sc|dsc|ipu|asean|apec|ipm|eng)\b/g,
      " ",
    )
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Maksimal 5 item terbaru, diutamakan dari dosen/penulis utama yang berbeda
function getDistinctLecturerHighlights(items) {
  // Highlight yang dipilih admin diutamakan (urut berdasarkan peringkat)
  const picked = items
    .filter((i) => i.isHighlight)
    .sort((a, b) => a.highlightRank - b.highlightRank || b.year - a.year);
  if (picked.length) return picked.slice(0, HIGHLIGHT_MAX);
  const sorted = [...items].sort((a, b) => b.year - a.year);
  const chosen = [],
    seen = new Set(),
    remaining = [];
  for (const item of sorted) {
    if (chosen.length >= HIGHLIGHT_MAX) break;
    const key = normalizeLeadLecturer(item.author);
    if (key && !seen.has(key)) {
      seen.add(key);
      chosen.push(item);
    } else remaining.push(item);
  }
  for (const item of remaining) {
    if (chosen.length >= HIGHLIGHT_MAX) break;
    chosen.push(item);
  }
  return chosen;
}

function renderPanelShell(tab) {
  const L = T();
  document.getElementById(`panel-${tab}`).innerHTML = `
          <div class="-mt-4 sm:-mt-5 mb-6"><div class="segmented" id="${tab}-subtabs" role="tablist"></div></div>

          <section class="mb-16">
              <div class="flex items-end justify-between gap-4 mb-5">
                  <h2 class="section-title">${L.highlight}</h2>
                  <div class="flex items-center gap-2">
                      <button type="button" class="icon-btn" data-hl="${tab}:-1" aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left text-xs"></i></button>
                      <button type="button" class="icon-btn" data-hl="${tab}:1" aria-label="Berikutnya"><i class="fa-solid fa-chevron-right text-xs"></i></button>
                  </div>
              </div>
              <div id="${tab}-highlight-box"></div>
          </section>

          <section>
              <div class="flex items-end justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
                  <h2 class="section-title">${esc(L.archive[tab])}</h2>
                  <div class="flex flex-wrap items-center gap-2">
                      <select id="${tab}-sort" data-sort="${tab}" class="filter-select" aria-label="${esc(L.filter.sort)}">
                          <option value="new">${esc(L.filter.newest)}</option>
                          <option value="old">${esc(L.filter.oldest)}</option>
                      </select>
                      <select id="${tab}-year" data-year="${tab}" class="filter-select" aria-label="${esc(L.filter.year)}"></select>
                  </div>
              </div>
              <div id="${tab}-archive-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"></div>
              <div class="flex items-center justify-between gap-4 mt-8">
                  <button type="button" id="${tab}-prev-btn" data-page="${tab}:-1" class="pager-btn"><i class="fa-solid fa-arrow-left text-xs"></i><span class="hidden sm:inline">${L.prev}</span></button>
                  <div id="${tab}-page-nums" class="flex items-center gap-1"></div>
                  <button type="button" id="${tab}-next-btn" data-page="${tab}:1" class="pager-btn"><span class="hidden sm:inline">${L.next}</span><i class="fa-solid fa-arrow-right text-xs"></i></button>
              </div>
          </section>`;
}

function pageList(cur, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const arr = [...new Set([1, total, cur - 1, cur, cur + 1])]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);
  const out = [];
  arr.forEach((p, i) => {
    if (i && p - arr[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

function renderCategoryTab(tab) {
  const L = T();
  const sub = state.activeSubTab[tab] || "nasional";
  const catKey = getCategoryKey(tab, sub);
  const items = state.data[catKey] || [];
  const hlBox = document.getElementById(`${tab}-highlight-box`);
  const grid = document.getElementById(`${tab}-archive-grid`);
  if (!hlBox || !grid) return;

  document.getElementById(`${tab}-subtabs`).innerHTML = [
    "nasional",
    "internasional",
  ]
    .map(
      (s) => `
          <button type="button" role="tab" data-sub="${tab}:${s}" class="${s === sub ? "active" : ""}" aria-selected="${s === sub}">
              ${L[s]}
          </button>`,
    )
    .join("");

  // --- Urutan (Terbaru/Terlama) & filter Tahun ---
  const mode = state.sortMode[tab] || "new";
  const years = [...new Set(items.map((x) => x.year))]
    .filter(Boolean)
    .sort((a, b) => b - a);
  let yr = state.yearFilter[tab] || "all";
  if (yr !== "all" && !years.some((y) => String(y) === String(yr))) yr = "all";
  const yearSel = document.getElementById(`${tab}-year`);
  if (yearSel)
    yearSel.innerHTML =
      `<option value="all">${esc(L.filter.allYears)}</option>` +
      years
        .map(
          (y) =>
            `<option value="${y}" ${String(y) === String(yr) ? "selected" : ""}>${y}</option>`,
        )
        .join("");
  const sortSel = document.getElementById(`${tab}-sort`);
  if (sortSel) sortSel.value = mode;
  const sorted = items
    .filter((x) => yr === "all" || String(x.year) === String(yr))
    .sort((a, b) => (mode === "old" ? a.year - b.year : b.year - a.year));
  const highlights = getDistinctLecturerHighlights(items);
  state.view[catKey] = { sorted, highlights };

  if (!items.length) {
    hlBox.innerHTML = `<div class="bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-500">${L.empty}</div>`;
    grid.innerHTML = "";
    document.getElementById(`${tab}-page-nums`).innerHTML = "";
    document.getElementById(`${tab}-prev-btn`).disabled = true;
    document.getElementById(`${tab}-next-btn`).disabled = true;
    return;
  }

  // --- Highlight ---
  if (state.highlightIndex[catKey] >= highlights.length)
    state.highlightIndex[catKey] = 0;
  const idx = state.highlightIndex[catKey];
  const it = highlights[idx];
  const dots = highlights
    .map(
      (_, i) =>
        `<button type="button" class="hl-dot ${i === idx ? "on" : ""}" data-hl-go="${tab}:${i}" aria-label="${i + 1}"></button>`,
    )
    .join("");

  hlBox.innerHTML = `
          <article class="hl-card bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div class="grid lg:grid-cols-[400px_1fr] fade-in">
                  <div class="relative bg-[#003366] text-white overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[300px]">
                      ${activityIllustration(it, idx)}
                      <div class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#00264d]/90 to-transparent pointer-events-none"></div>
                      <span class="absolute top-4 left-4 text-xs font-semibold bg-[#00264d]/70 text-white px-2.5 py-1 rounded-md tabular">${pad2(idx + 1)} / ${pad2(highlights.length)}</span>
                      <div class="absolute left-5 bottom-4 flex items-end gap-3">
                          <span class="text-3xl font-extrabold tracking-tight tabular leading-none">${esc(it.yearLabel || it.year)}</span>
                          <span class="text-[11px] font-bold uppercase tracking-[.14em] text-[#F2A900] pb-0.5">${L[sub]}</span>
                      </div>
                  </div>
                  <div class="p-6 sm:p-8 flex flex-col">
                      ${it.venue ? `<div class="text-xs font-semibold text-slate-500 mb-3">${esc(it.venue)}</div>` : ""}
                      <button type="button" data-open="${catKey}:h:${idx}" class="text-left text-xl sm:text-2xl font-bold text-slate-900 leading-snug hover:text-[#003366] cursor-pointer">
                          ${esc(it.title)}
                      </button>
                      <p class="text-sm text-slate-600 mt-3">${esc(it.author)}</p>
                      <div class="mt-auto pt-6 flex flex-wrap items-center justify-between gap-4">
                          <button type="button" data-open="${catKey}:h:${idx}" class="btn-primary">${L.detail}<i class="fa-solid fa-arrow-right text-xs"></i></button>
                          <div class="flex items-center gap-1.5">${dots}</div>
                      </div>
                  </div>
              </div>
              ${highlights.length > 1 ? `<div class="hl-progress"><span class="hl-bar" data-tab="${tab}"></span></div>` : ""}
          </article>`;

  // --- Arsip ---
  const totalPages = Math.max(
    1,
    Math.ceil(sorted.length / ARCHIVE_PER_PAGE),
  );
  state.archivePage[catKey] = Math.min(
    Math.max(1, state.archivePage[catKey]),
    totalPages,
  );
  const page = state.archivePage[catKey];
  const start = (page - 1) * ARCHIVE_PER_PAGE;

  grid.innerHTML = sorted
    .slice(start, start + ARCHIVE_PER_PAGE)
    .map(
      (item, i) => `
          <button type="button" class="archive-card" data-open="${catKey}:a:${start + i}">
              <div class="flex items-center justify-between gap-3">
                  <span class="year-chip">${esc(item.yearLabel || item.year)}</span>
                  <i class="arrow fa-solid fa-arrow-up-right text-xs text-slate-300"></i>
              </div>
              <h3 class="mt-4 text-[15px] font-bold text-slate-900 leading-snug line-clamp-3">${esc(item.title)}</h3>
              <p class="mt-2.5 text-sm text-slate-500 line-clamp-2">${esc(item.author)}</p>
              ${item.venue ? `<div class="mt-auto pt-4 text-xs text-slate-400 font-medium truncate w-full">${esc(item.venue)}</div>` : ""}
          </button>`,
    )
    .join("");

  document.getElementById(`${tab}-page-nums`).innerHTML = pageList(
    page,
    totalPages,
  )
    .map((p) =>
      p === "…"
        ? `<span class="px-1 text-slate-400">…</span>`
        : `<button type="button" class="page-num ${p === page ? "on" : ""}" data-page-go="${tab}:${p}">${p}</button>`,
    )
    .join("");
  document.getElementById(`${tab}-prev-btn`).disabled = page <= 1;
  document.getElementById(`${tab}-next-btn`).disabled =
    page >= totalPages;
}

function slideHighlight(tab, step) {
  const catKey = getCategoryKey(tab, state.activeSubTab[tab]);
  const n = (state.view[catKey]?.highlights || []).length;
  if (!n) return;
  state.highlightIndex[catKey] =
    (state.highlightIndex[catKey] + step + n) % n;
  renderCategoryTab(tab);
}

// =====================================================================
// 7b. Beranda (tata letak ala ERDC/CRREL: unggulan 01–06, sambutan,
//     bidang keahlian, kegiatan terbaru, mitra)
// =====================================================================
const CATEGORY_LABEL = {
  project: { id: "Proyek", en: "Project", zh: "项目", ja: "プロジェクト" },
  research: { id: "Publikasi", en: "Publication", zh: "出版物", ja: "出版物" },
  pengabdian: { id: "Pengabdian", en: "Service", zh: "社会服务", ja: "社会貢献" },
};
const FEATURE_COUNT = 6;
const homeState = { index: 0 };

function allItemsOf(tab) {
  return [
    ...(state.data[`${tab}Nas`] || []),
    ...(state.data[`${tab}Int`] || []),
  ].map((it) => ({ ...it, _tab: tab }));
}

// 6 unggulan: 2 terbaru dari tiap kategori (dosen berbeda), disusun bergantian
function getHomeFeatures() {
  const picked = DATA_TABS.flatMap(allItemsOf)
    .filter((i) => i.isHighlight)
    .sort((a, b) => a.highlightRank - b.highlightRank || b.year - a.year);
  if (picked.length) return picked.slice(0, FEATURE_COUNT);
  const per = DATA_TABS.map((tab) =>
    getDistinctLecturerHighlights(allItemsOf(tab)).slice(0, 2),
  );
  const out = [];
  for (let r = 0; r < 2; r++)
    per.forEach((list) => {
      if (list[r]) out.push(list[r]);
    });
  return out.slice(0, FEATURE_COUNT);
}

function getLatestItems(n = 6) {
  return DATA_TABS.flatMap(allItemsOf)
    .sort((a, b) => b.year - a.year)
    .slice(0, n);
}

function renderFeature() {
  const box = document.getElementById("home-feature");
  const v = state.view.home;
  if (!box || !v || !v.highlights.length) return;
  const L = T(),
    lang = state.lang;
  const list = v.highlights;
  if (homeState.index >= list.length) homeState.index = 0;
  const i = homeState.index,
    it = list[i];

  box.innerHTML = `
          <div class="grid lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] bg-white border border-slate-200 rounded-2xl overflow-hidden hl-card">
              <article class="relative bg-[#003366] text-white min-h-[340px] sm:min-h-[420px] overflow-hidden">
                  <div class="absolute inset-0 fade-in">${activityIllustration(it, i)}</div>
                  <div class="absolute inset-0 bg-gradient-to-t from-[#00264d] via-[#00264d]/60 to-transparent pointer-events-none"></div>
                  <div class="absolute inset-x-0 bottom-0 p-6 sm:p-8 fade-in">
                      <div class="flex items-center gap-3 text-xs font-bold">
                          <span class="text-[#F2A900] tabular text-sm">${pad2(i + 1)}</span>
                          <span class="uppercase tracking-[.14em] text-blue-100">${tx(CATEGORY_LABEL[it._tab])} · ${esc(it.yearLabel || it.year)}</span>
                      </div>
                      <button type="button" data-open="home:h:${i}" class="block text-left text-xl sm:text-3xl font-bold leading-tight mt-3 hover:underline decoration-[#F2A900] underline-offset-4 cursor-pointer">${esc(it.title)}</button>
                      <p class="text-sm text-blue-100/90 mt-3 line-clamp-1">${esc(it.author)}</p>
                  </div>
              </article>
              <ol class="divide-y divide-slate-100 flex flex-col">
                  ${list
                    .map(
                      (f, k) => `
                      <li class="flex-1">
                          <button type="button" data-feature="${k}" class="feature-item ${k === i ? "on" : ""}">
                              <span class="feature-num tabular">${pad2(k + 1)}</span>
                              <span class="min-w-0">
                                  <span class="block text-[11px] font-bold uppercase tracking-[.12em] text-slate-400">${tx(CATEGORY_LABEL[f._tab])} · ${esc(f.yearLabel || f.year)}</span>
                                  <span class="block text-sm font-semibold text-slate-800 leading-snug mt-1 line-clamp-2">${esc(f.title)}</span>
                              </span>
                          </button>
                      </li>`,
                    )
                    .join("")}
              </ol>
              ${list.length > 1 ? `<div class="hl-progress lg:col-span-2"><span class="hl-bar" data-tab="home"></span></div>` : ""}
          </div>`;
}

function stepFeature(step) {
  const n = (state.view.home?.highlights || []).length;
  if (!n) return;
  homeState.index = (homeState.index + step + n) % n;
  renderFeature();
}

function renderHome() {
  const panel = document.getElementById("panel-home");
  if (!panel) return;
  const L = T(),
    lang = state.lang,
    en = lang === "en";
  state.view.home = {
    highlights: getHomeFeatures(),
    sorted: getLatestItems(6),
  };

  const areaPhotos = [
    FREE_PHOTOS.geoid,
    FREE_PHOTOS.multibeamUsgs,
    FREE_PHOTOS.totalStation,
  ];
  const areas = EXPERTISE_AREAS.map((a, i) => {
    const lab = ORGANIZATION_DATA.labs[i];
    return `
              <article class="group bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                  <div class="relative aspect-[16/10] bg-[#003366] overflow-hidden">
                      <img src="${esc(areaPhotos[i].src)}" alt="${esc(tx(a))}" loading="lazy" class="w-full h-full object-cover transition duration-500 group-hover:scale-[1.04]" data-fallback="remove">
                      <span class="absolute bottom-2 right-2 text-[10px] bg-[#0f172a]/60 text-white/85 px-2 py-0.5 rounded">${esc(areaPhotos[i].credit)}</span>
                  </div>
                  <div class="p-5 flex flex-col flex-1">
                      <h3 class="text-base font-bold text-slate-900 leading-snug">${esc(tx(a))}</h3>
                      ${
                        lab
                          ? `<p class="text-sm text-slate-500 mt-1">${esc(pick(lab, "labName"))}</p>
                      <p class="text-sm text-slate-700 mt-3"><span class="text-slate-400">${L.head}:</span> ${esc(lab.head ? lab.head.name : "")}</p>`
                          : ""
                      }
                      <button type="button" data-tab="profile" class="mt-auto pt-4 self-start inline-flex items-center gap-2 text-xs font-semibold text-[#003366] cursor-pointer see-more">
                          ${L.seeStructure}<i class="fa-solid fa-arrow-right text-[10px]"></i>
                      </button>
                  </div>
              </article>`;
  }).join("");

  const latest = state.view.home.sorted
    .map(
      (it, i) => `
          <li>
              <button type="button" data-open="home:a:${i}" class="news-row">
                  <span class="news-year tabular">${esc(it.yearLabel || it.year)}</span>
                  <span class="min-w-0 flex-1">
                      <span class="block text-[11px] font-bold uppercase tracking-[.12em] text-[#003366]">${tx(CATEGORY_LABEL[it._tab])}</span>
                      <span class="block text-[15px] font-semibold text-slate-900 leading-snug mt-1">${esc(it.title)}</span>
                      <span class="block text-sm text-slate-500 mt-1 line-clamp-1">${esc(it.author)}</span>
                  </span>
              </button>
          </li>`,
    )
    .join("");

  panel.innerHTML = `
          <section class="mb-16">
              <div class="flex items-end justify-between gap-4 mb-5">
                  <h2 class="section-title">${L.highlight}</h2>
                  <div class="flex items-center gap-2">
                      <button type="button" class="icon-btn" data-feature-step="-1" aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left text-xs"></i></button>
                      <button type="button" class="icon-btn" data-feature-step="1" aria-label="Berikutnya"><i class="fa-solid fa-chevron-right text-xs"></i></button>
                  </div>
              </div>
              <div id="home-feature"></div>
          </section>

          <section class="grid lg:grid-cols-12 gap-10 mb-16 items-start">
              <div class="lg:col-span-7">
                  <div class="eyebrow">${L.welcome}</div>
                  <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2 leading-tight">${esc(siteText("about.title", L.aboutTitle))}</h2>
                  <p class="text-[15px] sm:text-base text-slate-600 leading-relaxed mt-4 text-justify">${esc(siteText("about.text", L.aboutText))}</p>
                  <div class="flex flex-wrap gap-3 mt-6">
                      <button type="button" data-tab="profile" class="btn-primary cta-jump">${L.ctaProfile}<i class="fa-solid fa-arrow-right text-xs"></i></button>
                      <button type="button" data-tab="fasilitas" class="pager-btn cta-jump">${L.ctaFacility}</button>
                  </div>
              </div>
              <div id="hero-stats" class="lg:col-span-5 grid grid-cols-2 gap-4"></div>
          </section>

          <section class="mb-16">
              <div class="flex items-end justify-between gap-4 mb-5">
                  <h2 class="section-title">${L.areas}</h2>
              </div>
              <div class="grid md:grid-cols-3 gap-5">${areas}</div>
          </section>

          <section class="mb-16">
              <div class="flex flex-wrap items-end justify-between gap-4 mb-2 pb-4 border-b border-slate-200">
                  <h2 class="section-title">${L.latest}</h2>
                  <div class="flex flex-wrap gap-2">
                      ${DATA_TABS.map((t) => `<button type="button" data-tab="${t}" class="latest-link">${esc(tx(TABS.find((x) => x.id === t).label))}<i class="fa-solid fa-arrow-right text-[10px]"></i></button>`).join("")}
                  </div>
              </div>
              <ul class="divide-y divide-slate-200">${latest}</ul>
          </section>

          <section>
              <div class="flex items-end justify-between gap-4 mb-6">
                  <h2 class="section-title">${L.partnersTitle}</h2>
                  <button type="button" data-tab="profile" class="text-sm font-semibold text-[#003366] cursor-pointer see-more">${L.seeMap} →</button>
              </div>
              <div class="marquee"><div class="marquee-track partner-marquee"></div></div>
          </section>`;

  renderFeature();
  renderStats();
  renderMarquee();
}

// ---------------------------------------------------------------------
// Siluet peralatan geodesi untuk banner & footer:
// satelit, receiver GNSS, total station + surveyor, prisma, TLS,
// kendaraan MLS, stasiun CORS, drone, kapal survei + multibeam
// ---------------------------------------------------------------------
function silhouetteSVG() {
  const tripod = (x, top, spread = 26) => `
          <path d="M${x} ${top} L${x - spread} 140 M${x} ${top} L${x + spread} 140 M${x} ${top} L${x} 140" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;
  return `<svg viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax slice" class="w-full h-full" aria-hidden="true">
          <g fill="#ffffff" stroke="#ffffff" opacity=".13">
              <!-- satelit -->
              <g transform="translate(250,30) rotate(-12)" stroke="none">
                  <rect x="-9" y="-7" width="18" height="14" rx="2"/><rect x="-38" y="-5" width="25" height="10"/><rect x="13" y="-5" width="25" height="10"/>
              </g>
              <!-- receiver GNSS di tripod -->
              ${tripod(140, 96)}
              <rect x="132" y="86" width="16" height="10" stroke="none"/>
              <rect x="137.5" y="60" width="5" height="28" stroke="none"/>
              <path d="M116 60 Q140 40 164 60 Z" stroke="none"/><rect x="114" y="58" width="52" height="6" rx="3" stroke="none"/>
              <!-- total station + surveyor -->
              ${tripod(330, 102)}
              <rect x="316" y="94" width="28" height="8" rx="2" stroke="none"/>
              <path d="M318 94 L318 66 L326 66 L326 94 Z M334 94 L334 66 L342 66 L342 94 Z" stroke="none"/>
              <rect x="322" y="70" width="16" height="16" rx="2" stroke="none"/>
              <rect x="306" y="73" width="42" height="8" rx="3" stroke="none" transform="rotate(-6 330 77)"/>
              <circle cx="372" cy="70" r="7" stroke="none"/>
              <path d="M362 80 Q372 76 382 80 L384 112 L360 112 Z" stroke="none"/>
              <path d="M366 112 L364 140 M378 112 L380 140" stroke-width="7" stroke-linecap="round"/>
              <path d="M362 84 L346 78" stroke-width="5" stroke-linecap="round"/>
              <!-- prisma -->
              <path d="M486 62 L486 140" stroke-width="3"/>
              <circle cx="486" cy="58" r="9" stroke="none"/>
              <path d="M486 100 L470 140 M486 100 L502 140" stroke-width="2.5"/>
              <!-- terrestrial laser scanner -->
              ${tripod(640, 104)}
              <rect x="622" y="50" width="36" height="54" rx="8" stroke="none"/>
              <path d="M640 72 L560 46 M640 72 L560 72 M640 72 L560 98 M640 72 L720 40 M640 72 L722 80" stroke-width="1" opacity=".8"/>
              <!-- kendaraan MLS -->
              <path d="M770 128 L776 108 L806 96 L872 96 L900 108 L918 112 L920 128 Z" stroke="none"/>
              <circle cx="796" cy="130" r="11" stroke="none"/><circle cx="892" cy="130" r="11" stroke="none"/>
              <rect x="814" y="90" width="50" height="6" stroke="none"/>
              <rect x="836" y="70" width="6" height="20" stroke="none"/>
              <rect x="828" y="58" width="22" height="14" rx="4" stroke="none"/>
              <path d="M852 62 Q862 52 872 62 Z" stroke="none"/>
              <!-- stasiun CORS -->
              <rect x="1000" y="92" width="22" height="48" stroke="none"/>
              <rect x="994" y="88" width="34" height="6" rx="2" stroke="none"/>
              <path d="M994 88 Q1011 66 1028 88 Z" stroke="none"/>
              <path d="M1040 140 L1040 104" stroke-width="3"/>
              <rect x="1030" y="96" width="30" height="16" stroke="none" transform="rotate(-20 1045 104)"/>
              <!-- drone -->
              <g transform="translate(1110,40)" stroke="none">
                  <rect x="-10" y="-4" width="20" height="9" rx="3"/>
                  <rect x="-30" y="-2" width="60" height="3"/>
                  <ellipse cx="-30" cy="-5" rx="13" ry="2.5"/><ellipse cx="30" cy="-5" rx="13" ry="2.5"/>
              </g>
              <!-- daratan -->
              <path d="M0 140 C120 134 220 142 360 138 S600 132 760 139 S1000 134 1150 138 L1150 150 L0 150 Z" stroke="none"/>
              <!-- kapal survei + kipas multibeam -->
              <path d="M1150 128 Q1170 122 1190 128 T1230 128 T1270 128 T1310 128 T1350 128 T1390 128 T1440 128 L1440 150 L1150 150 Z" stroke="none" opacity=".7"/>
              <path d="M1196 112 L1346 112 L1328 130 L1210 130 Z" stroke="none"/>
              <rect x="1236" y="90" width="52" height="22" rx="2" stroke="none"/>
              <path d="M1262 90 L1262 66" stroke-width="3"/>
              <path d="M1248 66 Q1262 56 1276 66 Z" stroke="none"/>
              <path d="M1270 130 L1214 150 M1270 130 L1242 150 M1270 130 L1270 150 M1270 130 L1298 150 M1270 130 L1326 150" stroke-width="1" opacity=".9"/>
          </g>
      </svg>`;
}

// =====================================================================
// 8. Modal detail
// =====================================================================
function buildDetailSections(item) {
  const venue = item.venue || "KBK Geodesi FT UGM";
  const author = item.author || "KBK Geodesi FT UGM";
  const year = item.yearLabel || item.year;
  const t = String(item.title || "").toLowerCase();
  const kind = /gnss|cors|inacors|sesar|deformasi|strain|gempa|geoid|gayaberat|insar|tectonic|earthquake/.test(t)
    ? "gnss"
    : /maritime|batas|laut|pesisir|hidrografi|abrasi|fisheries|vietnam|south china sea/.test(t)
      ? "marine"
      : /laser scanner|tls|lidar|jembatan|stasiun|topografi|jalan|kependudukan|banjir|longsor|total station/.test(t)
        ? "eng"
        : "base";
  const TPL = {
    base: {
      id: [`Pengumpulan dan pengolahan data geospasial (pengamatan GNSS/CORS, pengukuran terestris/fotogrametri, atau analisis spasial) oleh ${author} dalam kerangka ${venue}.`, `Pemodelan, analisis spasial, dan temuan teknis yang terdokumentasi pada ${venue}.`],
      en: [`Geospatial data acquisition and processing (GNSS/CORS observations, terrestrial/photogrammetric measurements, or spatial analysis) by ${author} within ${venue}.`, `Spatial models, analyses, and technical findings documented in ${venue}.`],
      zh: [`由 ${author} 在 ${venue} 框架下开展地理空间数据采集与处理（GNSS/CORS 观测、地面/摄影测量或空间分析）。`, `记录于 ${venue} 的建模、空间分析与技术成果。`],
      ja: [`${author} による ${venue} の枠組みでの地理空間データの取得と処理（GNSS/CORS観測、地上・写真測量、空間解析など）。`, `${venue} にまとめられたモデリング、空間解析、技術的知見。`],
    },
    gnss: {
      id: [`Pengolahan data GNSS kontinu/multi-epoch, analisis deret waktu posisi atau regangan, serta pemodelan geodinamika dan medan gayaberat oleh ${author}.`, `Parameter pergerakan, pola regangan, atau model geoid/deformasi untuk pemantauan tektonik, infrastruktur, dan mitigasi bencana.`],
      en: [`Processing of continuous/multi-epoch GNSS data, position or strain time-series analysis, and geodynamic or gravity-field modeling by ${author}.`, `Displacement parameters, strain patterns, or geoid/deformation models for tectonic monitoring, infrastructure, and disaster mitigation.`],
      zh: [`由 ${author} 进行连续/多期 GNSS 数据处理、位置或应变时间序列分析，以及地球动力学和重力场建模。`, `用于构造监测、基础设施和防灾减灾的位移参数、应变模式或大地水准面/形变模型。`],
      ja: [`${author} による連続・多時期GNSSデータの処理、位置・ひずみ時系列解析、地球ダイナミクス・重力場モデリング。`, `地殻変動モニタリング、インフラ、防災のための変位パラメータ、ひずみパターン、ジオイド・変形モデル。`],
    },
    marine: {
      id: [`Kajian aspek geospasial kelautan, analisis batas maritim, atau pemetaan wilayah pesisir dan perairan oleh ${author}.`, `Rekomendasi geospasial, peta pesisir/maritim, dan penguatan kapasitas tata kelola wilayah perairan.`],
      en: [`Study of marine geospatial aspects, maritime boundary analysis, or coastal and water-area mapping by ${author}.`, `Geospatial recommendations, coastal/maritime maps, and strengthened capacity for marine governance.`],
      zh: [`由 ${author} 开展海洋地理空间研究、海洋边界分析或海岸与水域测绘。`, `地理空间政策建议、海岸/海洋地图，以及海洋治理能力的提升。`],
      ja: [`${author} による海洋の地理空間的側面の研究、海洋境界の分析、沿岸・水域のマッピング。`, `地理空間的な提言、沿岸・海洋地図、海域ガバナンス能力の強化。`],
    },
    eng: {
      id: [`Survei lapangan, pemindaian 3D atau pembangunan sistem informasi geospasial, disertai evaluasi keteknikan oleh ${author}.`, `Model spasial, evaluasi geometrik/struktural, atau sistem informasi pendukung pengelolaan kawasan dan mitigasi risiko.`],
      en: [`Field surveys, 3D scanning or geospatial information system development, with engineering evaluation by ${author}.`, `Spatial models, geometric/structural evaluations, or information systems supporting area management and risk mitigation.`],
      zh: [`由 ${author} 开展野外测量、三维扫描或地理空间信息系统建设，并进行工程评估。`, `支持区域管理和风险减缓的空间模型、几何/结构评估或信息系统。`],
      ja: [`${author} による現地測量、3次元スキャン、地理空間情報システムの構築と工学的評価。`, `地域管理とリスク軽減を支える空間モデル、幾何・構造評価、情報システム。`],
    },
  };
  const [method, result] = TPL[kind][state.lang] || TPL[kind].en;
  return {
    abstract: item.abstract || `${item.title} (${year}) — ${author}. ${venue}.`,
    method: item.method || method,
    result: item.result || result,
  };
}

let lastFocus = null;
function openDetail(catKey, src, idx) {
  const v = state.view[catKey];
  const item = v && (src === "h" ? v.highlights : v.sorted)[idx];
  if (!item) return;
  const s = buildDetailSections(item);
  document.getElementById("modal-illustration").innerHTML =
    activityIllustration(item, idx);
  document.getElementById("modal-year").textContent =
    item.yearLabel || item.year;
  const venueEl = document.getElementById("modal-venue");
  venueEl.textContent = item.venue || "";
  venueEl.classList.toggle("hidden", !item.venue);
  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-author").textContent = item.author;
  document.getElementById("modal-abstract-text").textContent = s.abstract;
  document.getElementById("modal-method-text").textContent = s.method;
  document.getElementById("modal-result-text").textContent = s.result;
  const link = document.getElementById("modal-external-link");
  const ok = item.link && /^https?:\/\//i.test(item.link);
  link.href = ok ? item.link : "#";
  link.classList.toggle("hidden", !ok);

  lastFocus = document.activeElement;
  const modal = document.getElementById("detail-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.body.style.overflow = "hidden";
  modal.querySelector("[data-close-modal].icon-btn").focus();
}

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

// =====================================================================
// 9. Profil & struktur organisasi
// =====================================================================
function renderProfileIntro() {
  const L = T(),
    en = state.lang === "en";
  document.getElementById("profile-intro").innerHTML = `
          <div class="grid lg:grid-cols-12 gap-10 items-start">
              <div class="lg:col-span-7">
                  <div class="eyebrow">${L.about}</div>
                  <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2 leading-tight">${esc(siteText("about.title", L.aboutTitle))}</h2>
                  <p class="text-[15px] sm:text-base text-slate-600 leading-relaxed mt-4">${esc(siteText("about.text", L.aboutText))}</p>
              </div>
              <div class="lg:col-span-5">
                  <div class="text-xs font-semibold text-slate-500 mb-3">${L.areas}</div>
                  <ol class="area-list">
                      ${EXPERTISE_AREAS.map((a, i) => {
                        const open = OPEN_AREAS.has(i);
                        const desc = EXPERTISE_DESC[i] ? tx(EXPERTISE_DESC[i]) : "";
                        return `
                          <li class="area-item${open ? " open" : ""}">
                              <button type="button" class="area-head" data-area-toggle="${i}" aria-expanded="${open}" aria-controls="area-panel-${i}">
                                  <span class="area-num tabular">${pad2(i + 1)}</span>
                                  <span class="area-name">${esc(tx(a))}</span>
                                  <i class="fa-solid fa-chevron-down area-chevron" aria-hidden="true"></i>
                              </button>
                              <div class="area-panel" id="area-panel-${i}" role="region">
                                  <div class="area-panel-inner"><p>${esc(desc)}</p></div>
                              </div>
                          </li>`;
                      }).join("")}
                  </ol>
              </div>
          </div>`;
}

function renderOrganization() {
  const L = T(),
    en = state.lang === "en";
  const focus = (p) => (pick(p, "focus"));

  // Blok pemimpin unit — gaya sama untuk Ketua KBK dan setiap Kepala Lab (tanpa hierarki)
  const leader = (p, role, seed) => `
          <a href="${esc(p.profileUrl)}" target="_blank" rel="noopener noreferrer"
             class="relative mx-4 p-4 rounded-xl bg-[#003366] text-white flex items-center gap-3.5 overflow-hidden group">
              <div class="absolute inset-0 opacity-15 pointer-events-none">${contourSVG({ w: 320, h: 110, cx: 0.95, cy: 0.5, rings: 7, seed })}</div>
              ${avatar(p, "relative w-14 h-14 rounded-xl ring-2 ring-white/20")}
              <div class="relative min-w-0">
                  <div class="text-[10px] font-bold uppercase tracking-[.14em] text-[#F2A900]">${role}</div>
                  <div class="text-sm font-bold leading-snug mt-0.5 group-hover:underline">${esc(p.name)}</div>
                  <div class="text-xs text-blue-100/80 mt-1 line-clamp-2">${esc(focus(p))}</div>
              </div>
          </a>`;

  const memberList = (members) => `
          <div class="px-5 pt-5 pb-1 text-[11px] font-bold uppercase tracking-[.14em] text-slate-400">${L.members}</div>
          <ul class="px-2 pb-3">
              ${members
                .map(
                  (m) => `
                  <li>
                      <a href="${esc(m.profileUrl)}" target="_blank" rel="noopener noreferrer" class="member-row flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50">
                          ${avatar(m, "w-10 h-10 rounded-full")}
                          <div class="min-w-0 flex-1">
                              <div class="text-sm font-semibold text-slate-800 leading-snug">${esc(m.name)}</div>
                              <div class="text-xs text-slate-500 truncate">${esc(focus(m))}</div>
                          </div>
                          <i class="go fa-solid fa-arrow-up-right text-[10px] text-[#003366]"></i>
                      </a>
                  </li>`,
                )
                .join("")}
          </ul>`;

  const card = (title, body) => `
          <section class="bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden">
              <div class="h-1 bg-[#F2A900]"></div>
              <h3 class="px-5 pt-5 pb-4 text-base font-bold text-slate-900 leading-snug min-h-[4.5rem]">${esc(title)}</h3>
              ${body}
          </section>`;

  const kbkCard = card(
    L.kbkUnit,
    `
          ${leader(ORGANIZATION_DATA.chair, L.chair, 0.6)}
          <div class="px-5 pt-5 pb-1 text-[11px] font-bold uppercase tracking-[.14em] text-slate-400">${L.kbkScope}</div>
          <ul class="px-5 pb-5 pt-1 space-y-2.5">
              ${EXPERTISE_AREAS.map(
                (a) => `
                  <li class="flex items-start gap-2.5 text-sm text-slate-700">
                      <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F2A900] shrink-0"></span>${esc(tx(a))}
                  </li>`,
              ).join("")}
          </ul>`,
  );

  const labCards = ORGANIZATION_DATA.labs
    .map((lab, i) =>
      card(
        pick(lab, "labName"),
        (lab.head ? leader(lab.head, L.head, 1.8 + i * 2.4) : "") + memberList(lab.members),
      ),
    )
    .join("");

  document.getElementById("org-structure").innerHTML = `
          <div class="grid md:grid-cols-2 xl:grid-cols-4 gap-5 items-start">${kbkCard}${labCards}</div>`;
}

// =====================================================================
// 10. Peta jejaring mitra (D3)
// =====================================================================
const MAP = {
  W: 1000,
  H: 520,
  ready: false,
  t: null,
  active: null,
  hover: null,
  view: "indonesia",
  rafId: null,
  hintT: null,
};
const CLUSTER_K = 12;
// Mulai skala ini (tampilan Indonesia) mitra nasional langsung tampil satu per satu.
const NATIONAL_K = 4;
// Tata letak titik & label mitra nasional pada skala Indonesia (sebelum diperbesar ke Jawa),
// agar titik di Jakarta/Cibinong yang berdekatan tidak saling menumpuk. Satuan: piksel.
const MID_LAYOUT = {
  brin: { d: [4, -12], label: [9, -6, "start"] },
  bpn: { d: [-9, -3], label: [-9, -2, "end"] },
  big: { d: [-3, 9], label: [-9, 6, "end"] },
  itb: { d: [2, 8], label: [0, 15, "middle"] },
  undip: { d: [0, -2], label: [0, -14, "middle"] },
  its: { d: [0, 0], label: [9, -8, "start"] },
};
const VIEWS = {
  indonesia: [
    [94.5, -11.5],
    [141.5, 6.5],
  ],
  // Bukan tab: dipakai saat kluster mitra nasional diklik
  java: [
    [105.4, -8.4],
    [113.4, -5.7],
  ],
};

function toScreen(p) {
  return MAP.t.apply(MAP.projection([p.lon, p.lat]));
}
const colorOf = (p) =>
  p.group === "international" ? COLORS.teal : COLORS.navy;

function arcPath(a, b) {
  const dx = b[0] - a[0],
    dy = b[1] - a[1];
  const dist = Math.hypot(dx, dy) || 1;
  let nx = -dy / dist,
    ny = dx / dist;
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const bend = Math.min(dist * 0.28, 150);
  const mx = (a[0] + b[0]) / 2 + nx * bend,
    my = (a[1] + b[1]) / 2 + ny * bend;
  return `M${a[0].toFixed(1)},${a[1].toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}`;
}

function initNetworkMap() {
  if (MAP.ready) return;
  const svgEl = document.getElementById("network-map");
  if (!svgEl || typeof d3 === "undefined") return;
  MAP.ready = true;
  const { W, H } = MAP;
  const svg = d3.select(svgEl);
  MAP.svg = svg;
  MAP.t = d3.zoomIdentity;
  MAP.projection = d3
    .geoNaturalEarth1()
    .rotate([-110, 0])
    .fitExtent(
      [
        [8, 8],
        [W - 8, H - 8],
      ],
      { type: "Sphere" },
    );
  MAP.path = d3.geoPath(MAP.projection);

  MAP.gBase = svg.append("g");
  MAP.gBase
    .append("path")
    .attr("d", MAP.path({ type: "Sphere" }))
    .attr("fill", "#e4ebf3");
  MAP.gBase
    .append("path")
    .attr("d", MAP.path(d3.geoGraticule10()))
    .attr("fill", "none")
    .attr("stroke", "#d3dde8")
    .attr("stroke-width", 0.6)
    .attr("vector-effect", "non-scaling-stroke");
  MAP.gLand = MAP.gBase.append("g");
  MAP.gArcs = svg.append("g");
  MAP.gNodes = svg.append("g");

  MAP.zoom = d3
    .zoom()
    .scaleExtent([1, 90])
    .translateExtent([
      [0, 0],
      [W, H],
    ])
    .filter((ev) => {
      if (ev.type === "wheel") return ev.ctrlKey || ev.metaKey;
      if (ev.type === "touchstart")
        return ev.touches && ev.touches.length > 1;
      return !ev.button;
    })
    .wheelDelta(
      (ev) =>
        -ev.deltaY *
        (ev.deltaMode === 1 ? 0.05 : ev.deltaMode ? 1 : 0.002) *
        (ev.ctrlKey && Math.abs(ev.deltaY) < 50 ? 10 : 1),
    )
    .on("zoom", (ev) => {
      MAP.t = ev.transform;
      MAP.gBase.attr("transform", ev.transform);
      drawOverlay();
    });
  svg.call(MAP.zoom).style("touch-action", "pan-y");

  svgEl.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || e.metaKey) return;
      const hint = document.getElementById("map-hint");
      hint.textContent = T().wheelHint;
      hint.classList.add("show");
      clearTimeout(MAP.hintT);
      MAP.hintT = setTimeout(() => hint.classList.remove("show"), 1400);
    },
    { passive: true },
  );

  loadLand();
  drawOverlay();
  if (!REDUCED_MOTION) MAP.rafId = requestAnimationFrame(particleLoop);
  setTimeout(() => setMapView("indonesia", REDUCED_MOTION ? 0 : 1600), 350);
}

// Cadangan peta dasar: jika fetch JSON gagal (mis. index.html dibuka langsung dari
// disk lewat file://, yang memblokir fetch), muat data yang sama sebagai skrip.
function loadWorldScript() {
  if (window.KBK_WORLD_50M) return Promise.resolve(window.KBK_WORLD_50M);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "assets/vendor/geo/countries-50m.js";
    s.onload = () =>
      window.KBK_WORLD_50M ? resolve(window.KBK_WORLD_50M) : reject(new Error("geo"));
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

async function loadLand() {
  if (typeof topojson === "undefined") return;
  const urls = [
    "assets/vendor/geo/countries-50m.json",
    "assets/vendor/geo/countries-110m.json",
    loadWorldScript,
  ];
  for (const u of urls) {
    try {
      const world = typeof u === "function" ? await u() : await d3.json(u);
      const feats = topojson.feature(
        world,
        world.objects.countries,
      ).features;
      MAP.gLand
        .selectAll("path")
        .data(feats)
        .join("path")
        .attr("d", MAP.path)
        .attr("fill", (d) =>
          d.id === "360"
            ? "#c3d2e4"
            : d.id === "158" || d.id === "392"
              ? "#c9e3df"
              : "#f8fafc",
        )
        .attr("stroke", (d) => (d.id === "360" ? "#a9bdd4" : "#cbd5e1"))
        .attr("stroke-width", 0.6)
        .attr("vector-effect", "non-scaling-stroke");
      return;
    } catch (_e) {
      /* coba resolusi berikutnya */
    }
  }
}

function drawOverlay() {
  if (!MAP.ready) return;
  const L = T();
  const k = MAP.t.k;
  const expanded = k >= CLUSTER_K;
  const showNational = k >= NATIONAL_K;
  const midLayout = showNational && !expanded;
  const o = toScreen(UGM);
  const focus = MAP.hover || MAP.active;

  const nodes = ALL_PARTNERS.map((p) => ({ ...p, xy: toScreen(p) }));
  if (expanded) {
    // Geser sedikit titik yang bertumpuk (mis. BPN & BRIN di Jakarta)
    const placed = [o];
    nodes.forEach((n) => {
      let guard = 0;
      while (
        guard++ < 6 &&
        placed.some(
          (q) => Math.hypot(q[0] - n.xy[0], q[1] - n.xy[1]) < 12,
        )
      ) {
        n.xy = [n.xy[0] + 8, n.xy[1] - 6];
      }
      placed.push(n.xy);
    });
  }
  if (midLayout) {
    nodes.forEach((n) => {
      const m = MID_LAYOUT[n.id];
      if (m) n.xy = [n.xy[0] + m.d[0], n.xy[1] + m.d[1]];
    });
  }
  const visible = nodes.filter(
    (n) => showNational || n.group === "international",
  );

  // Garis penghubung
  MAP.gArcs
    .selectAll("g.arc")
    .data(visible, (d) => d.id)
    .join((enter) => {
      const g = enter
        .append("g")
        .attr("class", "arc")
        .style("pointer-events", "none");
      g.append("path")
        .attr("class", "arc-base")
        .attr("fill", "none")
        .attr("stroke-linecap", "round");
      g.append("path").attr("class", "arc-flow").attr("fill", "none");
      g.append("circle")
        .attr("class", "arc-dot")
        .attr("r", 3)
        .attr("opacity", 0);
      return g;
    })
    .each(function (d) {
      const on = focus === d.id;
      const col = on ? COLORS.gold : colorOf(d);
      const p = arcPath(o, d.xy);
      const g = d3.select(this).attr("opacity", focus && !on ? 0.2 : 1);
      g.select(".arc-base")
        .attr("d", p)
        .attr("stroke", col)
        .attr("stroke-opacity", on ? 0.35 : 0.16)
        .attr("stroke-width", on ? 6 : 4);
      g.select(".arc-flow")
        .attr("d", p)
        .attr("stroke", col)
        .attr("stroke-width", on ? 2.4 : 1.6);
      g.select(".arc-dot").attr("fill", col);
    });

  // Kluster mitra nasional (saat peta belum diperbesar ke Jawa)
  const clusterCenter = {
    lon: d3.mean(NATIONAL_PARTNERS, (p) => p.lon),
    lat: d3.mean(NATIONAL_PARTNERS, (p) => p.lat),
  };
  const clusterData =
    !showNational && k >= 3
      ? [{ id: "cluster", xy: toScreen(clusterCenter) }]
      : [];
  MAP.gNodes
    .selectAll("g.cluster")
    .data(clusterData, (d) => d.id)
    .join((enter) => {
      const g = enter
        .append("g")
        .attr("class", "cluster")
        .style("cursor", "pointer");
      g.append("circle")
        .attr("class", "pulse-ring")
        .attr("r", 12)
        .attr("fill", COLORS.navy);
      g.append("circle")
        .attr("r", 13)
        .attr("fill", COLORS.navy)
        .attr("stroke", "#fff")
        .attr("stroke-width", 2);
      g.append("text")
        .attr("class", "count")
        .attr("text-anchor", "middle")
        .attr("dy", "0.35em")
        .attr("fill", "#fff")
        .attr("font-size", 12)
        .attr("font-weight", 800)
        .style("pointer-events", "none");
      g.append("text")
        .attr("class", "map-label lbl")
        .attr("text-anchor", "end")
        .attr("x", -19)
        .attr("dy", "0.35em");
      g.on("click", () => setMapView("java"))
        .on("mouseenter", (e, d) =>
          showTooltip(
            d.xy,
            `<b>${NATIONAL_PARTNERS.length} ${esc(T().nationalPartners.toLowerCase())}</b><br><span class="muted">${esc(T().clusterHint)}</span>`,
          ),
        )
        .on("mouseleave", hideTooltip);
      return g;
    })
    .attr("transform", (d) => `translate(${d.xy[0]},${d.xy[1]})`)
    .each(function () {
      const g = d3.select(this);
      g.select(".count").text(NATIONAL_PARTNERS.length);
      g.select(".lbl").text(L.nationalPartners);
    });

  // Titik mitra
  MAP.gNodes
    .selectAll("g.pnode")
    .data(visible, (d) => d.id)
    .join((enter) => {
      const g = enter
        .append("g")
        .attr("class", "pnode")
        .style("cursor", "pointer");
      g.append("circle").attr("class", "halo").attr("fill-opacity", 0.18);
      g.append("circle")
        .attr("class", "dot")
        .attr("stroke", "#fff")
        .attr("stroke-width", 1.8);
      g.append("text").attr("class", "map-label").attr("dy", "0.35em");
      g.on("mouseenter", (e, d) => {
        MAP.hover = d.id;
        drawOverlay();
        showTooltip(
          d.xy,
          `<b>${esc(d.fullName)}</b><br><span class="muted">${esc(d.locationLabel)} · ${esc(T().fromUgm(distanceKm(UGM, d).toLocaleString()))}</span>`,
        );
      })
        .on("mouseleave", () => {
          MAP.hover = null;
          drawOverlay();
          hideTooltip();
        })
        .on("click", (e, d) => focusPartner(d.id));
      return g;
    })
    .attr("transform", (d) => `translate(${d.xy[0]},${d.xy[1]})`)
    .each(function (d) {
      const on = focus === d.id;
      const col = on ? COLORS.gold : colorOf(d);
      const g = d3.select(this);
      g.select(".halo")
        .attr("fill", col)
        .attr("r", on ? 14 : 10);
      g.select(".dot")
        .attr("fill", col)
        .attr("r", on ? 6.5 : 5);
      const [dx, dy, anchor] = expanded
        ? d.label
        : midLayout && MID_LAYOUT[d.id]
          ? MID_LAYOUT[d.id].label
          : [10, -8, "start"];
      g.select("text")
        .attr("x", dx)
        .attr("y", dy)
        .attr("text-anchor", anchor)
        .classed("is-on", on)
        .text(d.name);
    });

  // Titik pusat UGM
  MAP.gNodes
    .selectAll("g.ugm")
    .data([{ ...UGM, xy: o }])
    .join((enter) => {
      const g = enter
        .append("g")
        .attr("class", "ugm")
        .style("cursor", "pointer");
      g.append("circle")
        .attr("class", "pulse-ring")
        .attr("r", 9)
        .attr("fill", COLORS.gold);
      g.append("circle")
        .attr("r", 8)
        .attr("fill", COLORS.gold)
        .attr("stroke", COLORS.navy)
        .attr("stroke-width", 2.4);
      g.append("circle").attr("r", 2.6).attr("fill", COLORS.navy);
      g.append("text")
        .attr("class", "map-label ugm-label")
        .attr("dy", "0.35em");
      g.on("click", resetMap)
        .on("mouseenter", (e, d) =>
          showTooltip(
            d.xy,
            `<b>${esc(UGM.fullName)}</b><br><span class="muted">${esc(T().ugmNode)} · Yogyakarta</span>`,
          ),
        )
        .on("mouseleave", hideTooltip);
      return g;
    })
    .attr("transform", (d) => `translate(${d.xy[0]},${d.xy[1]})`)
    .raise()
    .select("text")
    .attr("x", showNational ? 0 : 13)
    .attr("y", showNational ? 22 : 0)
    .attr("text-anchor", showNational ? "middle" : "start")
    .text("Geodesi UGM");
}

function particleLoop(now) {
  MAP.rafId = requestAnimationFrame(particleLoop);
  if (state.activeMainTab !== "profile" || document.hidden) return;
  MAP.gArcs.selectAll("g.arc").each(function (d, i) {
    const path = this.querySelector(".arc-flow");
    const dot = this.querySelector(".arc-dot");
    const len = path.getTotalLength();
    if (!len) return;
    const dur = 1400 + len * 6;
    const t = ((now + i * 620) % dur) / dur;
    const pt = path.getPointAtLength(t * len);
    dot.setAttribute("cx", pt.x);
    dot.setAttribute("cy", pt.y);
    dot.setAttribute("opacity", Math.sin(t * Math.PI).toFixed(2));
  });
}

function showTooltip(xy, html) {
  const svgEl = document.getElementById("network-map");
  const tip = document.getElementById("map-tooltip");
  const pt = svgEl.createSVGPoint();
  pt.x = xy[0];
  pt.y = xy[1];
  const sp = pt.matrixTransform(svgEl.getScreenCTM());
  const r = svgEl.parentElement.getBoundingClientRect();
  tip.style.left = `${sp.x - r.left}px`;
  tip.style.top = `${sp.y - r.top}px`;
  tip.innerHTML = html;
  tip.classList.add("show");
}
function hideTooltip() {
  document.getElementById("map-tooltip").classList.remove("show");
}

function fitBounds(b, dur = 1200) {
  const { W, H } = MAP;
  const pts = [
    [b[0][0], b[0][1]],
    [b[1][0], b[0][1]],
    [b[0][0], b[1][1]],
    [b[1][0], b[1][1]],
  ].map(MAP.projection);
  const xs = pts.map((p) => p[0]),
    ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    y0 = Math.min(...ys),
    y1 = Math.max(...ys);
  const k = Math.max(
    1,
    Math.min(90, 0.88 / Math.max((x1 - x0) / W, (y1 - y0) / H)),
  );
  const tr = d3.zoomIdentity
    .translate(W / 2 - (k * (x0 + x1)) / 2, H / 2 - (k * (y0 + y1)) / 2)
    .scale(k);
  MAP.svg
    .transition()
    .duration(REDUCED_MOTION ? 0 : dur)
    .ease(d3.easeCubicInOut)
    .call(MAP.zoom.transform, tr);
}

function setMapView(name, dur = 1200) {
  MAP.view = name;
  renderMapControls();
  if (!MAP.ready) return;
  if (name === "world") {
    MAP.svg
      .transition()
      .duration(REDUCED_MOTION ? 0 : dur)
      .ease(d3.easeCubicInOut)
      .call(MAP.zoom.transform, d3.zoomIdentity);
  } else {
    fitBounds(VIEWS[name], dur);
  }
}

function focusPartner(id) {
  const p = ALL_PARTNERS.find((x) => x.id === id);
  if (!p) return;
  MAP.active = id;
  MAP.view = null;
  renderPartnerPanel();
  renderMapControls();
  renderActiveCard();
  if (!MAP.ready) return;
  const lon0 = Math.min(p.lon, UGM.lon),
    lon1 = Math.max(p.lon, UGM.lon);
  const lat0 = Math.min(p.lat, UGM.lat),
    lat1 = Math.max(p.lat, UGM.lat);
  const cx = (lon0 + lon1) / 2,
    cy = (lat0 + lat1) / 2;
  const w = Math.max(lon1 - lon0, 4.5) * 1.35,
    h = Math.max(lat1 - lat0, 3) * 1.35;
  fitBounds(
    [
      [cx - w / 2, cy - h / 2],
      [cx + w / 2, cy + h / 2],
    ],
    1100,
  );
  drawOverlay();
}

function resetMap() {
  MAP.active = null;
  renderPartnerPanel();
  renderActiveCard();
  setMapView("indonesia");
  drawOverlay();
}

function renderMapControls() {
  const v = T().mapViews;
  document.getElementById("map-views").innerHTML = [
    "world",
    "indonesia",
  ]
    .map(
      (n) =>
        `<button type="button" data-mapview="${n}" class="${MAP.view === n || (n === "indonesia" && MAP.view === "java") ? "active" : ""}">${v[n]}</button>`,
    )
    .join("");
  document.getElementById("map-legend").innerHTML = `
          <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#F2A900] ring-2 ring-[#003366]"></span>Geodesi UGM</span>
          <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#003366]"></span>${T().nationalPartners}</span>
          <span class="inline-flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full bg-[#0f766e]"></span>${T().intlPartners}</span>`;
}

function logoImg(p, cls = "") {
  return `<img src="${esc(p.logos[0])}" alt="${esc(p.fullName)}" class="${cls}" data-label="${esc(p.name)}"
                   data-srcs="${esc(p.logos.join("|"))}" data-i="0" data-fallback="logo">`;
}

// Bidang keahlian: klik untuk membuka/menutup deskripsi (auto-minimize bidang lain)
const OPEN_AREAS = new Set();
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-area-toggle]");
  if (!btn) return;
  const i = Number(btn.dataset.areaToggle);
  const item = btn.closest(".area-item");
  const list = item.closest(".area-list");
  const open = !item.classList.contains("open");
  OPEN_AREAS.clear();
  if (list) {
    list.querySelectorAll(".area-item.open").forEach((other) => {
      if (other !== item) {
        other.classList.remove("open");
        const otherBtn = other.querySelector("[data-area-toggle]");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
  if (open) OPEN_AREAS.add(i);
  item.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", String(open));
});

// Coba sumber logo berikutnya; jika semua gagal, tampilkan nama singkat
function logoNext(img) {
  const list = (img.dataset.srcs || "").split("|");
  const i = Number(img.dataset.i || 0) + 1;
  if (i < list.length) {
    img.dataset.i = i;
    img.src = list[i];
  } else logoFallback(img);
}

function renderPartnerPanel() {
  const L = T();
  const countries = new Set(ALL_PARTNERS.map((p) => p.country)).size;
  const row = (p) => `
          <li>
              <button type="button" data-partner="${p.id}" class="partner-row ${MAP.active === p.id ? "active" : ""}">
                  <span class="partner-logo">${logoImg(p)}</span>
                  <span class="min-w-0 flex-1">
                      <span class="block text-sm font-semibold text-slate-900 truncate">${esc(p.name)}</span>
                      <span class="block text-xs text-slate-500 truncate">${esc(p.fullName)} · ${esc(p.locationLabel)}</span>
                  </span>
                  <span class="text-xs font-semibold text-slate-400 tabular whitespace-nowrap">${distanceKm(UGM, p).toLocaleString()} km</span>
              </button>
          </li>`;
  const group = (label, color, list) => `
          <div class="px-5 pt-4 pb-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-slate-400">
              <span class="w-2 h-2 rounded-full" style="background:${color}"></span>${label}
          </div>
          <ul class="px-2 pb-1">${list.map(row).join("")}</ul>`;

  document.getElementById("partner-panel").innerHTML = `
          <div class="px-5 py-5 border-b border-slate-100 flex items-end justify-between gap-3">
              <div>
                  <div class="text-xs font-semibold text-slate-500">Geodesi UGM · Yogyakarta</div>
                  <div class="text-2xl font-bold text-slate-900 mt-0.5">${L.partnersCount(ALL_PARTNERS.length)}</div>
              </div>
              <div class="text-sm text-slate-500">${L.countries(countries)}</div>
          </div>
          ${group(
            L.nationalPartners,
            COLORS.navy,
            ALL_PARTNERS.filter((p) => p.group === "national"),
          )}
          ${group(
            L.intlPartners,
            COLORS.teal,
            ALL_PARTNERS.filter((p) => p.group === "international"),
          )}
          <div class="h-3"></div>`;
}

function renderActiveCard() {
  const card = document.getElementById("map-active-card");
  const p = ALL_PARTNERS.find((x) => x.id === MAP.active);
  if (!p) {
    card.classList.add("hidden");
    card.innerHTML = "";
    return;
  }
  card.innerHTML = `
          <div class="flex items-start gap-3">
              <span class="partner-logo">${logoImg(p)}</span>
              <div class="min-w-0 flex-1">
                  <div class="text-sm font-bold text-slate-900 leading-snug">${esc(p.fullName)}</div>
                  <div class="text-xs text-slate-500 mt-0.5">${esc(p.locationLabel)} · ${esc(T().fromUgm(distanceKm(UGM, p).toLocaleString()))}</div>
                  <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#003366] mt-2 hover:underline">
                      ${esc(T().website)}<i class="fa-solid fa-arrow-up-right text-[9px]"></i>
                  </a>
              </div>
              <button type="button" data-mapzoom="reset" class="text-slate-400 hover:text-slate-700 cursor-pointer" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
          </div>`;
  card.classList.remove("hidden");
}

function renderMarquee() {
  const tiles = ALL_PARTNERS.map(
    (p) => `
          <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="logo-tile" title="${esc(p.fullName)}">
              <span class="logo-box">${logoImg(p)}</span>
              <span class="logo-caption">${esc(p.name)}</span>
          </a>`,
  ).join("");
  document.querySelectorAll(".partner-marquee").forEach((track) => {
    if (REDUCED_MOTION) {
      track.classList.add("static");
      track.innerHTML = tiles;
    } else
      track.innerHTML =
        tiles +
        tiles.replace(
          /class="logo-tile"/g,
          'class="logo-tile" aria-hidden="true" tabindex="-1"',
        );
  });
}

// =====================================================================
// 11. Fasilitas
// =====================================================================
function facilityTitle(f) {
  return pick(f, "title") || f.title || "";
}

// =====================================================================
// Portofolio grup riset (hanya kolom publik; kolom internal tidak pernah dikirim)
// =====================================================================
function linkify(escaped) {
  return escaped.replace(
    /https?:\/\/[^\s<]+[^\s<.,;:)]/g,
    (u) => `<a href="${u}" target="_blank" rel="noopener noreferrer" class="text-[#003366] underline break-all">${u}</a>`,
  );
}

function bulletList(text) {
  const lines = String(text || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  if (lines.length <= 1)
    return `<p class="text-sm text-slate-600 leading-relaxed">${linkify(esc(lines[0] || ""))}</p>`;
  return `<ul class="space-y-1.5">${lines
    .map(
      (l) => `<li class="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
              <span class="mt-2 w-1.5 h-1.5 rounded-full bg-[#F2A900] shrink-0"></span><span class="min-w-0">${linkify(esc(l))}</span></li>`,
    )
    .join("")}</ul>`;
}

// Nama penanggung jawab tanpa gelar di belakang koma → kunci filter (gelar berbeda tetap satu orang)
const leadKey = (n) => String(n || "").split(",")[0].trim();

function renderPortfolio() {
  const panel = document.getElementById("panel-portofolio");
  if (!panel) return;
  const P = T().portfolio;
  const all = state.portfolios;
  if (!all.length) {
    panel.innerHTML = `
          <div class="pf-empty">
              <img
                src="assets/siluet-gedung-geodesi.png"
                alt="Siluet Gedung Departemen Teknik Geodesi FT UGM"
                class="pf-empty-silhouette"
                loading="lazy"
                data-fallback="remove"
              />
              <p class="pf-empty-text">${esc(P.empty)}</p>
          </div>`;
    return;
  }
  const leads = [...new Set(all.map((p) => leadKey(p.lead_name)).filter(Boolean))];
  if (state.pfLead && !leads.includes(state.pfLead)) state.pfLead = "";
  const list = state.pfLead ? all.filter((p) => leadKey(p.lead_name) === state.pfLead) : all;

  // Kegiatan yang ditautkan ke portofolio (diisi lewat "Sinkron dari portofolio" di admin)
  const S = T().stats;
  const catLabel = { project: S.project, research: S.research, pengabdian: S.pengabdian };
  const related = {};
  const flat = [];
  for (const items of Object.values(state.data))
    for (const it of items) if (it.portfolioId) (related[it.portfolioId] ||= []).push(it);
  for (const arr of Object.values(related)) arr.sort((a, b) => b.year - a.year);
  state.view.portfolio = { highlights: [], sorted: flat };

  const sec = (label, val) => {
    const s = tx(val);
    return s ? `<div><h4 class="eyebrow mb-2">${esc(label)}</h4>${bulletList(s)}</div>` : "";
  };
  const relSec = (p) => {
    const arr = related[p.id] || [];
    if (!arr.length) return "";
    return `<div><h4 class="eyebrow mb-2">${esc(P.related)} (${arr.length})</h4><ul class="space-y-1.5">${arr
      .map((it) => {
        const k = flat.push(it) - 1;
        return `<li><button type="button" data-open="portfolio:a:${k}" class="pf-rel">
                  <span class="pf-rel-meta tabular">${esc(it.yearLabel || it.year)} · ${esc(catLabel[it.category] || "")}</span>
                  <span class="pf-rel-title">${esc(it.title)}</span></button></li>`;
      })
      .join("")}</ul></div>`;
  };
  const chip = (val, label) =>
    `<button type="button" data-pf-lead="${esc(val)}" class="pf-chip${state.pfLead === val ? " on" : ""}" aria-pressed="${state.pfLead === val}">${esc(label)}</button>`;

  panel.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
              ${leads.length > 1 ? `<div class="flex flex-wrap gap-2" role="group" aria-label="${esc(P.lead)}">${chip("", P.all)}${leads.map((l) => chip(l, l)).join("")}</div>` : "<span></span>"}
              <span class="text-sm font-semibold text-slate-500">${esc(P.count(list.length))}</span>
          </div>
          <div class="grid lg:grid-cols-2 gap-6 items-start">
          ${list
            .map(
              (p, i) => `
              <article class="pf-card bg-white border border-slate-200 rounded-2xl overflow-hidden">
                  <div class="h-1 bg-[#F2A900]"></div>
                  <div class="p-6 sm:p-8">
                      <div class="flex items-center gap-3 text-xs font-bold">
                          <span class="text-[#F2A900] tabular">${pad2(i + 1)}</span>
                          ${p.period ? `<span class="text-slate-400 uppercase tracking-[.12em]">${esc(P.period)} ${esc(p.period)}</span>` : ""}
                          ${(related[p.id] || []).length ? `<span class="ml-auto text-[#003366] bg-[#eef3f9] rounded-full px-2 py-0.5 normal-case tracking-normal">${(related[p.id] || []).length} ${esc(P.related.toLowerCase())}</span>` : ""}
                      </div>
                      <h3 class="text-lg font-bold text-slate-900 leading-snug mt-2">${esc(tx(p.unit))}</h3>
                      ${p.lead_name ? `<p class="text-sm text-slate-600 mt-1"><span class="text-slate-400">${esc(P.lead)}:</span> ${esc(p.lead_name)}</p>` : ""}
                      <div class="mt-4">${bulletList(tx(p.theme))}</div>
                      <details class="pf-details mt-5 border-t border-slate-100 pt-4">
                          <summary class="cursor-pointer text-sm font-semibold text-[#003366] select-none">${esc(P.more)}</summary>
                          <div class="mt-4 space-y-5">
                              ${sec(P.projects, p.projects)}${sec(P.outputs, p.outputs)}${relSec(p)}${sec(P.facilities, p.facilities)}
                              ${sec(P.partners, p.partners)}${sec(P.outcomes, p.outcomes)}${sec(P.synergy, p.synergy)}
                          </div>
                      </details>
                  </div>
              </article>`,
            )
            .join("")}
          </div>`;
}

function renderFacilities() {
  const L = T(),
    en = state.lang === "en";
  document.getElementById("facilities-grid").innerHTML =
    FACILITIES_DATA.map((f, i) => {
      const title = facilityTitle(f);
      return `
              <button type="button" class="facility-card group" data-facility="${i}">
                  <div class="relative aspect-[4/3] w-full overflow-hidden bg-[#003366]">
                      <img src="${esc(f.photos[0].src)}" alt="${esc(title)}" loading="lazy" class="w-full h-full object-cover" data-fallback="hide">
                      <span class="absolute top-3 left-3 bg-white/95 text-[#003366] text-[11px] font-bold px-2 py-0.5 rounded-md tabular">${pad2(i + 1)}</span>
                  </div>
                  <div class="p-5 flex flex-col flex-1 w-full">
                      <div class="flex items-center gap-2.5">
                          <span class="w-8 h-8 rounded-lg bg-[#eef3f9] text-[#003366] grid place-items-center text-sm shrink-0"><i class="${f.icon}"></i></span>
                          <h3 class="text-[15px] font-bold text-slate-900 leading-snug">${esc(title)}</h3>
                      </div>
                      <p class="mt-3 text-sm text-slate-600 leading-relaxed">${esc(pick(f, "desc"))}</p>
                      <span class="mt-auto pt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#003366]">
                          ${L.facilityOpen}<i class="fa-solid fa-arrow-right text-[10px] transition group-hover:translate-x-0.5"></i>
                      </span>
                  </div>
              </button>`;
    }).join("");

  const total = WORKSTATIONS.reduce((a, w) => a + w.count, 0);
  document.getElementById("workstation-section").innerHTML = `
          <div class="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div class="flex flex-wrap items-center justify-between gap-4 px-6 sm:px-7 py-5 border-b border-slate-100">
                  <div class="flex items-center gap-3">
                      <span class="w-10 h-10 rounded-xl bg-[#eef3f9] text-[#003366] grid place-items-center"><i class="fa-solid fa-desktop"></i></span>
                      <div>
                          <h3 class="text-base font-bold text-slate-900">Workstation (High Spec PC)</h3>
                          <div class="text-sm text-slate-500">${L.pcTotal(total)}</div>
                      </div>
                  </div>
                  <a href="${PC_BOOKING_URL}" target="_blank" rel="noopener noreferrer" class="btn-primary">
                      ${L.pcBook}<i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                  </a>
              </div>
              <div class="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
                  ${WORKSTATIONS.map(
                    (w) => `
                      <div class="px-6 sm:px-7 py-5 flex items-center justify-between gap-4">
                          <div class="min-w-0">
                              <div class="text-sm font-semibold text-slate-800 leading-snug">${esc(pick(w, "lab"))}</div>
                              <div class="text-xs text-slate-400 mt-0.5 tabular">${esc(w.code)}-01 – ${esc(w.code)}-${pad2(w.count)}</div>
                          </div>
                          <div class="text-right shrink-0">
                              <div class="text-3xl font-extrabold text-[#003366] tabular leading-none">${w.count}</div>
                              <div class="text-[11px] font-semibold text-slate-400 mt-1">PC</div>
                          </div>
                      </div>`,
                  ).join("")}
              </div>
          </div>`;
  renderTraining();
}

// Pelatihan (dalam pengembangan). Teks bisa diganti admin lewat "Teks situs":
//   training.title, training.desc (kosongkan = memakai teks bawaan).
function renderTraining() {
  const ws = document.getElementById("workstation-section");
  if (!ws) return;
  let box = document.getElementById("training-section");
  if (!box) {
    box = document.createElement("div");
    box.id = "training-section";
    box.className = "mt-8";
    ws.after(box);
  }
  const L = T().training;
  box.innerHTML = `
          <div class="training-card">
              <div class="flex items-start gap-4">
                  <span class="w-11 h-11 rounded-xl bg-[#eef3f9] text-[#003366] grid place-items-center shrink-0"><i class="fa-solid fa-chalkboard-user"></i></span>
                  <div class="min-w-0 flex-1">
                      <div class="flex flex-wrap items-center gap-2.5">
                          <h3 class="text-base font-bold text-slate-900">${esc(siteText("training.title", L.title))}</h3>
                          <span class="training-badge"><i class="fa-solid fa-person-digging" aria-hidden="true"></i>${esc(L.badge)}</span>
                      </div>
                      <p class="text-sm text-slate-600 leading-relaxed mt-2 max-w-3xl">${esc(siteText("training.desc", L.desc))}</p>
                  </div>
                  <span class="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-slate-400 shrink-0 self-center">
                      <i class="fa-regular fa-clock" aria-hidden="true"></i>${esc(L.note)}
                  </span>
              </div>
          </div>`;
}

// ---- Modal fasilitas & galeri ----
const facilityPhotoCache = {};
const facilityState = { index: -1, photos: [], current: 0 };

function probeImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

// Ambil foto lab dari folder FACILITY_PHOTO_DIR; jika kosong, gunakan foto bawaan
async function loadFacilityPhotos(f) {
  if (facilityPhotoCache[f.id]) return facilityPhotoCache[f.id];
  const candidates = Array.from(
    { length: FACILITY_PHOTO_MAX },
    (_, i) => `${FACILITY_PHOTO_DIR}${f.id}-${i + 1}.jpg`,
  );
  const found = await Promise.all(candidates.map(probeImage));
  const local = candidates
    .filter((_, i) => found[i])
    .map((src) => ({ src }));
  let photos = local;
  if (!photos.length) {
    const ok = await Promise.all(f.photos.map((p) => probeImage(p.src)));
    photos = f.photos.filter((_, i) => ok[i]);
  }
  facilityPhotoCache[f.id] = photos.length ? photos : f.photos;
  return facilityPhotoCache[f.id];
}

function renderGallery() {
  const box = document.getElementById("facility-gallery");
  const { photos, current } = facilityState;
  const f = FACILITIES_DATA[facilityState.index];
  if (!photos.length) {
    box.innerHTML = `<div class="gallery-main aspect-[4/3] grid place-items-center text-sm text-slate-300">…</div>`;
    return;
  }
  const p = photos[current];
  box.innerHTML = `
          <div class="gallery-main aspect-[4/3]">
              <img src="${esc(p.src)}" alt="${esc(facilityTitle(f))} ${current + 1}" class="fade-in" data-fallback="fade">
              ${
                photos.length > 1
                  ? `
                  <button type="button" class="gallery-nav left-3" data-gallery="-1" aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left text-xs"></i></button>
                  <button type="button" class="gallery-nav right-3" data-gallery="1" aria-label="Berikutnya"><i class="fa-solid fa-chevron-right text-xs"></i></button>`
                  : ""
              }
              <span class="absolute bottom-3 right-3 text-xs font-semibold bg-[#0f172a]/70 text-white px-2.5 py-1 rounded-md tabular">${current + 1} / ${photos.length}</span>
              ${p.credit ? `<span class="absolute bottom-3 left-3 text-[10px] bg-[#0f172a]/60 text-white/80 px-2 py-0.5 rounded">${esc(p.credit)}</span>` : ""}
          </div>
          ${
            photos.length > 1
              ? `
              <div class="flex gap-2 mt-3 overflow-hidden flex-wrap">
                  ${photos.map((ph, i) => `<button type="button" class="gallery-thumb ${i === current ? "on" : ""}" data-gallery-go="${i}"><img src="${esc(ph.src)}" alt="" loading="lazy"></button>`).join("")}
              </div>`
              : ""
          }`;
}

async function openFacility(i) {
  const f = FACILITIES_DATA[i];
  if (!f) return;
  const en = state.lang === "en";
  facilityState.index = i;
  facilityState.current = 0;
  facilityState.photos = facilityPhotoCache[f.id] || [];

  document.getElementById("facility-icon").innerHTML =
    `<i class="${f.icon}"></i>`;
  document.getElementById("facility-index").textContent =
    `${pad2(i + 1)} / ${pad2(FACILITIES_DATA.length)}`;
  document.getElementById("facility-title").textContent =
    facilityTitle(f);
  document.getElementById("facility-desc").textContent = pick(f, "desc");
  document.getElementById("facility-how").textContent = pick(f, "how");
  document.getElementById("facility-uses").innerHTML = (
    pick(f, "uses")
  )
    .map(
      (u) => `
          <li class="flex items-start gap-2.5"><span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F2A900] shrink-0"></span>${esc(u)}</li>`,
    )
    .join("");
  renderGallery();

  lastFocus = document.activeElement;
  const modal = document.getElementById("facility-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modal.querySelector(".modal-panel").scrollTop = 0;
  document.body.classList.add("modal-open");
  document.body.style.overflow = "hidden";
  modal.querySelector("[data-close-facility].icon-btn").focus();

  const photos = await loadFacilityPhotos(f);
  if (facilityState.index === i) {
    facilityState.photos = photos;
    renderGallery();
  }
}

function closeFacility() {
  const modal = document.getElementById("facility-modal");
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  document.body.style.overflow = "";
  facilityState.index = -1;
  if (lastFocus) lastFocus.focus();
}

function stepGallery(step) {
  const n = facilityState.photos.length;
  if (n < 2) return;
  facilityState.current = (facilityState.current + step + n) % n;
  renderGallery();
}

// =====================================================================
// 12. Render & event
// =====================================================================
function renderAll() {
  applyLanguageTexts();
  renderNav();
  renderBanner();
  renderSyncIndicator();
  DATA_TABS.forEach((t) => {
    renderPanelShell(t);
    renderCategoryTab(t);
  });
  renderHome();
  renderProfileIntro();
  renderOrganization();
  renderMapControls();
  renderPartnerPanel();
  renderActiveCard();
  renderMarquee();
  renderFacilities();
  renderPortfolio();
  renderFooterStats();
  if (MAP.ready) drawOverlay();
  if (facilityState.index >= 0) {
    const f = FACILITIES_DATA[facilityState.index],
      en = state.lang === "en";
    document.getElementById("facility-title").textContent =
      facilityTitle(f);
    document.getElementById("facility-desc").textContent = pick(f, "desc");
    document.getElementById("facility-how").textContent = pick(f, "how");
    document.getElementById("facility-uses").innerHTML = (
      pick(f, "uses")
    )
      .map(
        (u) => `
              <li class="flex items-start gap-2.5"><span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F2A900] shrink-0"></span>${esc(u)}</li>`,
      )
      .join("");
  }
}

function setLanguage(l) {
  if (!LANGS.includes(l) || l === state.lang) return;
  state.lang = l;
  try {
    localStorage.setItem("kbk-lang", l);
  } catch (_e) {}
  localizeActivities();
  renderAll();
}

function bindEvents() {
  document.addEventListener("change", (e) => {
    const el = e.target;
    const tab = el.dataset.sort || el.dataset.year;
    if (!tab) return;
    if (el.dataset.sort) state.sortMode[tab] = el.value;
    else state.yearFilter[tab] = el.value;
    state.archivePage[getCategoryKey(tab, state.activeSubTab[tab])] = 1;
    renderCategoryTab(tab);
  });

  document.addEventListener("click", (e) => {
    const el = e.target.closest(
      "[data-pf-lead],[data-tab],[data-sub],[data-hl],[data-hl-go],[data-page],[data-page-go],[data-open],[data-partner],[data-mapview],[data-mapzoom],[data-lang],[data-close-modal],[data-facility],[data-close-facility],[data-gallery],[data-gallery-go],[data-feature],[data-feature-step],#menu-btn",
    );
    if (!el) return;

    if (el.dataset.pfLead !== undefined) {
      state.pfLead = el.dataset.pfLead;
      return renderPortfolio();
    }
    if (el.dataset.feature !== undefined) {
      homeState.index = Number(el.dataset.feature);
      return renderFeature();
    }
    if (el.dataset.featureStep)
      return stepFeature(Number(el.dataset.featureStep));
    if (el.dataset.facility !== undefined)
      return openFacility(Number(el.dataset.facility));
    if (el.hasAttribute("data-close-facility")) return closeFacility();
    if (el.dataset.gallery)
      return stepGallery(Number(el.dataset.gallery));
    if (el.dataset.galleryGo !== undefined) {
      facilityState.current = Number(el.dataset.galleryGo);
      return renderGallery();
    }

    if (el.id === "menu-btn") return toggleMobileMenu();
    if (el.dataset.lang) return setLanguage(el.dataset.lang);
    if (el.hasAttribute("data-close-modal")) return closeDetailModal();

    if (el.dataset.tab) {
      e.preventDefault();
      return switchMainTab(el.dataset.tab);
    }
    if (el.dataset.sub) {
      const [tab, sub] = el.dataset.sub.split(":");
      state.activeSubTab[tab] = sub;
      return renderCategoryTab(tab);
    }
    if (el.dataset.hl) {
      const [tab, step] = el.dataset.hl.split(":");
      return slideHighlight(tab, Number(step));
    }
    if (el.dataset.hlGo) {
      const [tab, i] = el.dataset.hlGo.split(":");
      state.highlightIndex[getCategoryKey(tab, state.activeSubTab[tab])] =
        Number(i);
      return renderCategoryTab(tab);
    }
    if (el.dataset.page || el.dataset.pageGo) {
      const [tab, n] = (el.dataset.page || el.dataset.pageGo).split(":");
      const key = getCategoryKey(tab, state.activeSubTab[tab]);
      state.archivePage[key] = el.dataset.page
        ? state.archivePage[key] + Number(n)
        : Number(n);
      renderCategoryTab(tab);
      const grid = document.getElementById(`${tab}-archive-grid`);
      const top =
        grid.getBoundingClientRect().top +
        window.scrollY -
        document.getElementById("site-header").offsetHeight -
        90;
      if (window.scrollY > top)
        window.scrollTo({
          top,
          behavior: REDUCED_MOTION ? "auto" : "smooth",
        });
      return;
    }
    if (el.dataset.open) {
      const [catKey, src, idx] = el.dataset.open.split(":");
      return openDetail(catKey, src, Number(idx));
    }
    if (el.dataset.partner) return focusPartner(el.dataset.partner);
    if (el.dataset.mapview) {
      MAP.active = null;
      renderPartnerPanel();
      renderActiveCard();
      setMapView(el.dataset.mapview);
      drawOverlay();
      return;
    }
    if (el.dataset.mapzoom) {
      if (el.dataset.mapzoom === "reset") return resetMap();
      if (MAP.ready)
        MAP.svg
          .transition()
          .duration(350)
          .call(
            MAP.zoom.scaleBy,
            el.dataset.mapzoom === "in" ? 1.8 : 1 / 1.8,
          );
    }
  });

  // Hover daftar mitra -> sorot garis di peta
  const panel = document.getElementById("partner-panel");
  panel.addEventListener("mouseover", (e) => {
    const row = e.target.closest("[data-partner]");
    const id = row ? row.dataset.partner : null;
    if (id !== MAP.hover) {
      MAP.hover = id;
      drawOverlay();
    }
  });
  panel.addEventListener("mouseleave", () => {
    MAP.hover = null;
    drawOverlay();
  });

  // Highlight berpindah otomatis setelah bilah progres penuh (berhenti saat kursor di atas kartu)
  document.addEventListener("animationend", (e) => {
    if (!e.target.classList || !e.target.classList.contains("hl-bar"))
      return;
    const tab = e.target.dataset.tab;
    if (
      state.activeMainTab !== tab ||
      document.body.classList.contains("modal-open")
    )
      return;
    if (tab === "home") stepFeature(1);
    else slideHighlight(tab, 1);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDetailModal();
      closeFacility();
      closeMobileMenu();
    }
    if (
      facilityState.index >= 0 &&
      (e.key === "ArrowLeft" || e.key === "ArrowRight")
    )
      stepGallery(e.key === "ArrowLeft" ? -1 : 1);
  });
  window.addEventListener("hashchange", () => {
    const h = location.hash.replace("#", "");
    if (h && h !== state.activeMainTab) switchMainTab(h);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    // ?lang=zh di URL (untuk tautan yang dibagikan), lalu pilihan tersimpan
    const fromUrl = new URLSearchParams(location.search).get("lang");
    const saved = localStorage.getItem("kbk-lang");
    if (LANGS.includes(fromUrl)) state.lang = fromUrl;
    else if (LANGS.includes(saved)) state.lang = saved;
  } catch (_e) {}
  document.querySelectorAll(".banner-silhouettes").forEach((el) => {
    el.innerHTML = silhouetteSVG();
  });
  document.getElementById("hero-contours").innerHTML = contourSVG({
    w: 1400,
    h: 420,
    cx: 0.86,
    cy: 0.62,
    rings: 16,
    seed: 2.3,
  });
  renderAll();
  bindEvents();
  // Gambar yang sudah gagal dimuat sebelum skrip ini berjalan → terapkan cadangan
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event("error"));
  });
  const hash = location.hash.replace("#", "");
  switchMainTab(TABS.some((t) => t.id === hash) ? hash : "home", {
    scroll: false,
  });
  loadRemoteData();
  loadPublicStats();
});
