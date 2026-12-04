export interface BlogPost {
  slug: string
  publishedAt: string
  readTime: string
  category: string
  title: {
    id: string
    en: string
  }
  excerpt: {
    id: string
    en: string
  }
  keywords: string[]
  sections: Array<{
    heading: {
      id: string
      en: string
    }
    body: {
      id: string
      en: string
    }
  }>
}

export const blogPosts: BlogPost[] = [
  {
    slug: "cara-menghitung-harga-jual-shopee-tiktok-shop",
    publishedAt: "2026-12-04",
    readTime: "4 min",
    category: "UMKM & Bisnis",
    title: {
      id: "Cara Menghitung Harga Jual Shopee & TikTok Shop Biar Nggak Rugi Admin",
      en: "How to Calculate Shopee & TikTok Shop Selling Prices Without Losing to Fees",
    },
    excerpt: {
      id: "Banyak seller pemula merasa omzet ramai tapi untung tipis. Pelajari rumus mudah menghitung harga jual setelah potongan biaya admin, promo, dan affiliate.",
      en: "Many sellers get high revenue but thin profits. Learn the exact formula to price products after admin, promo, and affiliate fees.",
    },
    keywords: [
      "kalkulator harga jual shopee",
      "biaya admin tiktok shop",
      "tips jualan online umkm",
    ],
    sections: [
      {
        heading: {
          id: "Kenapa Seller Sering Salah Hitung Margin?",
          en: "Why Sellers Often Miscalculate Margins",
        },
        body: {
          id: "Kesalahan paling umum adalah menaikkan harga dari modal (misal modal Rp 50.000 lalu ditambah 20% = Rp 60.000), padahal potongan marketplace dihitung dari harga jual akhir, bukan dari modal. Jika total biaya admin + gratis ongkir + affiliate mencapai 15%, maka 15% x Rp 60.000 = Rp 9.000 langsung terpotong.",
          en: "The most common mistake is marking up from cost without accounting for marketplace fees being charged on the final selling price.",
        },
      },
      {
        heading: {
          id: "Rumus Harga Jual yang Benar",
          en: "The Correct Selling Price Formula",
        },
        body: {
          id: "Gunakan rumus: Harga Jual = (Modal + Target Untung Bersih) / (1 - Total Persentase Potongan). Dengan rumus ini, berapapun potongan adminnya, target untung bersih kamu tetap aman dan utuh.",
          en: "Use: Selling Price = (Cost + Target Net Profit) / (1 - Total Fee Percentage). This keeps your net profit intact.",
        },
      },
      {
        heading: {
          id: "Gunakan Kalkulator Gratis di Showcase",
          en: "Use the Free Calculator in Showcase",
        },
        body: {
          id: "Supaya nggak perlu hitung manual pakai kalkulator HP, kamu bisa langsung pakai Kalkulator Harga Jual Marketplace gratis di halaman Showcase, lengkap dengan preset potongan Shopee dan TikTok Shop.",
          en: "You can use the free Marketplace Price Calculator directly on our Showcase page with ready-made Shopee and TikTok presets.",
        },
      },
    ],
  },
  {
    slug: "kenapa-umkm-wajib-punya-website-katalog-sendiri",
    publishedAt: "2026-12-03",
    readTime: "3 min",
    category: "Digitalisasi UMKM",
    title: {
      id: "Kenapa UMKM Wajib Punya Website Katalog Sendiri Mulai Rp 150 Ribu",
      en: "Why Small Businesses Need Their Own Catalog Website Starting at Rp 150k",
    },
    excerpt: {
      id: "Mengandalkan media sosial saja sering bikin informasi produk tenggelam. Website katalog bikin usaha lebih dipercaya dan orderan langsung masuk ke WhatsApp.",
      en: "Relying only on social media buries product info. A dedicated catalog website builds trust and sends orders straight to WhatsApp.",
    },
    keywords: [
      "jasa website umkm 150rb",
      "website katalog produk whatsapp",
      "digitalisasi umkm bogor",
    ],
    sections: [
      {
        heading: {
          id: "Pelanggan Malas Scroll Feed yang Berantakan",
          en: "Customers Dislike Scrolling Messy Feeds",
        },
        body: {
          id: "Saat calon pembeli klik link di bio Instagram atau TikTok, mereka ingin langsung melihat daftar menu/produk, harga jelas, lokasi Google Maps, dan tombol pesan. Website katalog merangkum semuanya dalam satu halaman rapi.",
          en: "Visitors clicking your bio link want clear pricing, product photos, Google Maps location, and an instant order button in one clean page.",
        },
      },
      {
        heading: {
          id: "Order Masuk Langsung ke WhatsApp Tanpa Potongan",
          en: "Direct WhatsApp Orders with Zero Commission",
        },
        body: {
          id: "Berbeda dengan aplikasi pihak ketiga yang memotong komisi per transaksi, website sendiri mengarahkan pembeli langsung ke WhatsApp kamu dengan format pesan rapi. Keuntungan 100% milik usahamu.",
          en: "Unlike third-party apps that take a cut per order, your own website sends buyers straight to your WhatsApp with zero commission.",
        },
      },
    ],
  },
  {
    slug: "sistem-absensi-rfid-iot-esp32-nextjs",
    publishedAt: "2026-12-01",
    readTime: "5 min",
    category: "IoT & Engineering",
    title: {
      id: "Membangun Sistem Absensi RFID Real-Time dengan ESP32 dan Next.js",
      en: "Building a Real-Time RFID Attendance System with ESP32 and Next.js",
    },
    excerpt: {
      id: "Studi kasus implementasi perangkat keras ESP32 + reader RFID yang terintegrasi langsung ke dashboard web Next.js untuk pencatatan kehadiran otomatis.",
      en: "A case study on integrating ESP32 + RFID hardware directly with a Next.js web dashboard for automated attendance tracking.",
    },
    keywords: [
      "absensi rfid esp32",
      "iot nextjs indonesia",
      "sistem otomatisasi sekolah",
    ],
    sections: [
      {
        heading: {
          id: "Arsitektur Perangkat Keras & Web",
          en: "Hardware & Web Architecture",
        },
        body: {
          id: "Modul ESP32 membaca UID kartu RFID dalam hitungan milidetik, lalu mengirimkan request HTTP POST ke endpoint API Next.js. Data langsung tercatat ke database beserta timestamp masuk dan pulang secara real-time.",
          en: "The ESP32 reads the RFID card UID in milliseconds and sends an HTTP POST request to the Next.js API endpoint, recording check-in/out timestamps in real time.",
        },
      },
      {
        heading: {
          id: "Dampak Otomatisasi di Lingkungan Sekolah",
          en: "Impact of Automation in Schools",
        },
        body: {
          id: "Rekapitulasi kehadiran guru dan karyawan yang sebelumnya memakan waktu manual kini tersedia instan di dashboard admin dan bisa diekspor kapan saja.",
          en: "Teacher and staff attendance recaps that previously took manual effort are now instantly available on the admin dashboard.",
        },
      },
    ],
  },
]
