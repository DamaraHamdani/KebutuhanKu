/**
 * KebutuhanKu — Centralized Whitelabel Business Configuration
 * Read dynamically by both the Express/Gemini backend and the React frontend.
 * Update contact numbers, prices, stock notes, and catalog items here.
 */
export const APP_CONFIG = {
  brandName: "KebutuhanKu",
  businessType: "Retail Store / Toko Ritel Kebutuhan Sehari-hari",
  tagline: "Semua Kebutuhan, Satu Tujuan.",
  description:
    "KebutuhanKu adalah toko ritel modern yang menyediakan beragam kebutuhan sehari-hari, mulai dari produk rumah tangga, makanan dan minuman, perlengkapan pribadi, hingga berbagai kebutuhan keluarga. Mengutamakan kualitas produk, harga kompetitif, kemudahan berbelanja, dan pelayanan terbaik untuk setiap pelanggan.",

  themeColor: {
    primary: "#1A1615",
    accent: "#D4AF37",
    bgLight: "#FAF8F5",
    surface: "#FFFFFF",
    text: "#292524",
  },

  contact: {
    whatsapp: "6285795877191",
    email: "info@kebutuhanku.com",
    address: "Indonesia",
    whatsappDisplay: "+62 857-9587-7191",
    serviceNote: "Konfirmasi ketersediaan stok, harga terbaru, dan pengiriman melalui WhatsApp.",
  },

  heroImage: "/src/assets/images/hero_kebutuhanku_store_1797991288723.jpg",
  fallbackImage: "/src/assets/images/gallery_retail_experience_1797991288703.jpg",

  categories: [
    "Semua",
    "Kebutuhan Rumah Tangga",
    "Makanan & Minuman",
    "Produk Kebersihan",
    "Perawatan Pribadi",
  ],

  products: [
    // --- Kategori 1: Makanan & Minuman ---
    {
      id: 1,
      sku: "KK-MM-01",
      name: "Air Mineral Aqua 600 ml",
      category: "Makanan & Minuman",
      price: 3000,
      priceNote: "Harga indikatif",
      unit: "per botol",
      shortNote: "Botol 600 ml",
      description:
        "Air mineral dalam kemasan botol praktis 600 ml untuk menemani aktivitas harian, kerja, sekolah, maupun perjalanan.",
      highlights: [
        "Kemasan botol 600 ml higienis dan praktis dibawa",
        "Tersedia pembelian satuan maupun jumlah banyak",
        "Pastikan ketersediaan stok varian dingin atau suhu ruang via WhatsApp",
      ],
      image: "/src/assets/images/item_aqua_water_1797992147309.jpg",
      fallbackImage: "/src/assets/images/product_food_beverage_1797991290991.jpg",
    },
    {
      id: 2,
      sku: "KK-MM-02",
      name: "Teh Botol Sosro Original 450 ml",
      category: "Makanan & Minuman",
      price: 6000,
      priceNote: "Harga indikatif",
      unit: "per botol",
      shortNote: "Botol 450 ml",
      description:
        "Minuman teh melati siap minum kemasan 450 ml dengan cita rasa khas yang segar untuk dinikmati kapan saja.",
      highlights: [
        "Siap minum dalam kemasan botol 450 ml",
        "Cocok untuk pendamping makan siang atau camilan",
        "Bisa dipesan satuan atau per dus sesuai stok",
      ],
      image: "/src/assets/images/solo_teh_botol_1797992663037.jpg",
      fallbackImage: "/src/assets/images/item_beverage_pack_1797992146852.jpg",
    },
    {
      id: 3,
      sku: "KK-MM-03",
      name: "Susu UHT Ultra Milk Cokelat 250 ml",
      category: "Makanan & Minuman",
      price: 7500,
      priceNote: "Harga indikatif",
      unit: "per kotak",
      shortNote: "Kotak 250 ml",
      description:
        "Susu cair UHT rasa cokelat kemasan kotak 250 ml yang praktis sebagai bekal harian anak maupun pekerja.",
      highlights: [
        "Kemasan tetrapak 250 ml dengan sedotan praktis",
        "Disimpan rapi di suhu ruang sebelum dibuka",
        "Cocok untuk stok minuman keluarga di rumah",
      ],
      image: "/src/assets/images/solo_susu_cokelat_1797992663616.jpg",
      fallbackImage: "/src/assets/images/item_beverage_pack_1797992146852.jpg",
    },
    {
      id: 4,
      sku: "KK-MM-04",
      name: "Indomie Goreng Original 85 g",
      category: "Makanan & Minuman",
      price: 3500,
      priceNote: "Harga indikatif",
      unit: "per bungkus",
      shortNote: "Kemasan 85 g",
      description:
        "Mi instan goreng rasa original kemasan 85 gram yang praktis disiapkan sebagai stok makanan cepat saji di rumah.",
      highlights: [
        "Berat bersih 85 g lengkap dengan bumbu dan pelengkap",
        "Tahan simpan untuk persediaan dapur bulanan",
        "Tersedia pembelian eceran maupun jumlah grosir",
      ],
      image: "/src/assets/images/solo_indomie_goreng_1797992663236.jpg",
      fallbackImage: "/src/assets/images/item_noodle_eggs_1797992147284.jpg",
    },

    // --- Kategori 2: Kebutuhan Rumah Tangga ---
    {
      id: 5,
      sku: "KK-RT-01",
      name: "Beras Ramos Setra 5 kg",
      category: "Kebutuhan Rumah Tangga",
      price: 75000,
      priceNote: "Harga indikatif",
      unit: "per karung",
      shortNote: "Kemasan 5 kg",
      description:
        "Beras putih pulen kualitas pilihan kemasan 5 kg yang cocok untuk konsumsi nasi sehari-hari keluarga.",
      highlights: [
        "Ukuran 5 kg pas untuk kebutuhan mingguan hingga bulanan",
        "Bulir beras bersih dan pulen saat dimasak",
        "Konfirmasi merek dan harga harian terbaru via WhatsApp",
      ],
      image: "/src/assets/images/solo_beras_putih_1797992661297.jpg",
      fallbackImage: "/src/assets/images/item_cooking_oil_rice_1797992146290.jpg",
    },
    {
      id: 6,
      sku: "KK-RT-02",
      name: "Minyak Goreng Bimoli 1 Liter",
      category: "Kebutuhan Rumah Tangga",
      price: 20000,
      priceNote: "Harga indikatif",
      unit: "per pouch",
      shortNote: "Refill 1 Liter",
      description:
        "Minyak goreng kelapa sawit jernih kemasan pouch isi ulang 1 liter untuk kebutuhan memasak sehari-hari.",
      highlights: [
        "Kemasan pouch 1 liter praktis dan mudah dituang",
        "Cocok untuk menumis maupun menggoreng",
        "Harga mengikuti penyesuaian stok pasar harian",
      ],
      image: "/src/assets/images/item_cooking_oil_rice_1797992146290.jpg",
      fallbackImage: "/src/assets/images/product_daily_bundle_1797991289226.jpg",
    },
    {
      id: 7,
      sku: "KK-RT-03",
      name: "Gula Pasir Gulaku 1 kg",
      category: "Kebutuhan Rumah Tangga",
      price: 18000,
      priceNote: "Harga indikatif",
      unit: "per bungkus",
      shortNote: "Kemasan 1 kg",
      description:
        "Gula pasir kristal putih kemasan 1 kg untuk kebutuhan seduhan teh, kopi, dan bahan masakan keluarga.",
      highlights: [
        "Butiran halus mudah larut dalam minuman panas maupun dingin",
        "Kemasan rapat menjaga kebersihan dan kelembapan gula",
        "Wajib dimiliki sebagai stok pokok dapur",
      ],
      image: "/src/assets/images/solo_gula_pasir_1797992665331.jpg",
      fallbackImage: "/src/assets/images/item_cooking_oil_rice_1797992146290.jpg",
    },
    {
      id: 8,
      sku: "KK-RT-04",
      name: "Telur Ayam Negeri 1 kg",
      category: "Kebutuhan Rumah Tangga",
      price: 29000,
      priceNote: "Harga indikatif",
      unit: "per kg",
      shortNote: "Segar 1 kg",
      description:
        "Telur ayam negeri segar ukuran standar pilihan untuk lauk sehari-hari, sarapan, dan keperluan membuat kue.",
      highlights: [
        "Dipilih langsung sebelum dikemas untuk pengiriman",
        "Sumber protein praktis dan serbaguna untuk dapur",
        "Harga telur dapat berubah mengikuti pasokan harian",
      ],
      image: "/src/assets/images/solo_telur_ayam_1797992665646.jpg",
      fallbackImage: "/src/assets/images/item_noodle_eggs_1797992147284.jpg",
    },

    // --- Kategori 3: Produk Kebersihan ---
    {
      id: 9,
      sku: "KK-PK-01",
      name: "Sunlight Sabun Cuci Piring 650 ml",
      category: "Produk Kebersihan",
      price: 16000,
      priceNote: "Harga indikatif",
      unit: "per pouch",
      shortNote: "Jeruk Nipis 650 ml",
      description:
        "Cairan pencuci piring ekstrak jeruk nipis kemasan refill 650 ml untuk mengangkat lemak membandel pada peralatan makan.",
      highlights: [
        "Kemasan refill hemat 650 ml",
        "Membantu membersihkan piring, gelas, dan wajan berminyak",
        "Aroma segar jeruk nipis nyaman di dapur",
      ],
      image: "/src/assets/images/item_dish_laundry_soap_1797992147358.jpg",
      fallbackImage: "/src/assets/images/product_cleaning_care_1797991291138.jpg",
    },
    {
      id: 10,
      sku: "KK-PK-02",
      name: "Rinso Deterjen Cair 750 ml",
      category: "Produk Kebersihan",
      price: 22000,
      priceNote: "Harga indikatif",
      unit: "per pouch",
      shortNote: "Anti Noda 750 ml",
      description:
        "Deterjen cair konsentrat kemasan 750 ml yang efektif membersihkan pakaian harian baik cuci tangan maupun mesin cuci.",
      highlights: [
        "Mudah larut tanpa meninggalkan residu serbuk",
        "Membantu menjaga warna dan kesegaran pakaian",
        "Kemasan refill praktis untuk stok bulanan",
      ],
      image: "/src/assets/images/product_cleaning_care_1797991291138.jpg",
      fallbackImage: "/src/assets/images/item_dish_laundry_soap_1797992147358.jpg",
    },
    {
      id: 11,
      sku: "KK-PK-03",
      name: "Super Pell Pembersih Lantai 770 ml",
      category: "Produk Kebersihan",
      price: 15000,
      priceNote: "Harga indikatif",
      unit: "per pouch",
      shortNote: "Refill 770 ml",
      description:
        "Cairan pel lantai kemasan pouch 770 ml untuk membersihkan debu dan menjaga aroma segar ruangan di rumah.",
      highlights: [
        "Membersihkan permukaan keramik dan granit rumah",
        "Cepat kering dengan wangi segar tahan lama",
        "Cek varian aroma tersedia melalui WhatsApp",
      ],
      image: "/src/assets/images/item_dish_laundry_soap_1797992147358.jpg",
      fallbackImage: "/src/assets/images/product_cleaning_care_1797991291138.jpg",
    },
    {
      id: 12,
      sku: "KK-PK-04",
      name: "Wipol Karbol Wangi Cemara 750 ml",
      category: "Produk Kebersihan",
      price: 17500,
      priceNote: "Harga indikatif",
      unit: "per pouch",
      shortNote: "Cemara 750 ml",
      description:
        "Karbol wangi cemara kemasan refill 750 ml untuk membantu membersihkan kamar mandi dan area lembap di rumah.",
      highlights: [
        "Cocok untuk lantai kamar mandi dan area teras",
        "Aroma cemara segar mengurangi bau tak sedap",
        "Kemasan isi ulang 750 ml praktis disimpan",
      ],
      image: "/src/assets/images/product_cleaning_care_1797991291138.jpg",
      fallbackImage: "/src/assets/images/item_dish_laundry_soap_1797992147358.jpg",
    },

    // --- Kategori 4: Perawatan Pribadi ---
    {
      id: 13,
      sku: "KK-PP-01",
      name: "Lifebuoy Sabun Mandi Cair 400 ml",
      category: "Perawatan Pribadi",
      price: 24000,
      priceNote: "Harga indikatif",
      unit: "per pouch",
      shortNote: "Refill 400 ml",
      description:
        "Sabun mandi cair kemasan isi ulang 400 ml dengan busa lembut untuk menjaga kebersihan tubuh seluruh anggota keluarga.",
      highlights: [
        "Kemasan refill 400 ml ekonomis untuk botol dispenser",
        "Mudah dibilas dan terasa segar setelah mandi",
        "Tanyakan pilihan varian aroma ke admin via WhatsApp",
      ],
      image: "/src/assets/images/product_personal_care_1797991291627.jpg",
      fallbackImage: "/src/assets/images/item_bath_oral_care_1797992148682.jpg",
    },
    {
      id: 14,
      sku: "KK-PP-02",
      name: "Clear Sampo Anti Ketombe 160 ml",
      category: "Perawatan Pribadi",
      price: 27000,
      priceNote: "Harga indikatif",
      unit: "per botol",
      shortNote: "Botol 160 ml",
      description:
        "Sampo perawatan kulit kepala kemasan botol 160 ml untuk membantu rambut tetap bersih, ringan, dan segar.",
      highlights: [
        "Ukuran botol 160 ml ringkas untuk rumah maupun bepergian",
        "Membantu membersihkan minyak berlebih di kulit kepala",
        "Cocok untuk pemakaian harian pria dan wanita",
      ],
      image: "/src/assets/images/item_bath_oral_care_1797992148682.jpg",
      fallbackImage: "/src/assets/images/product_personal_care_1797991291627.jpg",
    },
    {
      id: 15,
      sku: "KK-PP-03",
      name: "Pepsodent Pasta Gigi 190 g",
      category: "Perawatan Pribadi",
      price: 14500,
      priceNote: "Harga indikatif",
      unit: "per tube",
      shortNote: "Tube 190 g",
      description:
        "Pasta gigi pencegah gigi berlubang ukuran keluarga 190 gram untuk perawatan kebersihan gigi dan mulut pagi serta malam.",
      highlights: [
        "Ukuran besar 190 g hemat untuk pemakaian sekeluarga",
        "Aroma mint segar nyaman digunakan setiap hari",
        "Tersedia pilihan satuan untuk kebutuhan rumah tangga",
      ],
      image: "/src/assets/images/item_bath_oral_care_1797992148682.jpg",
      fallbackImage: "/src/assets/images/product_personal_care_1797991291627.jpg",
    },
    {
      id: 16,
      sku: "KK-PP-04",
      name: "Paseo Tisu Wajah 250 Sheets",
      category: "Perawatan Pribadi",
      price: 13500,
      priceNote: "Harga indikatif",
      unit: "per pack",
      shortNote: "Soft Pack 250 lbr",
      description:
        "Tisu wajah lembut 2 ply isi 250 lembar dalam kemasan soft pack yang praktis diletakkan di meja makan, ruang tamu, atau mobil.",
      highlights: [
        "Isi 250 lembar lembut dan nyaman di kulit",
        "Kemasan soft pack higienis dan mudah ditarik",
        "Ideal untuk stok rumah tangga maupun kantor",
      ],
      image: "/src/assets/images/product_personal_care_1797991291627.jpg",
      fallbackImage: "/src/assets/images/item_bath_oral_care_1797992148682.jpg",
    },
  ],

  pillars: [
    {
      index: "01",
      title: "Produk Pilihan",
      description:
        "Setiap kategori dikurasi secara cermat agar pelanggan menemukan kebutuhan sehari-hari dengan mutu yang terjaga.",
    },
    {
      index: "02",
      title: "Harga Kompetitif",
      description:
        "Penawaran harga dirancang bersaing dan transparan untuk mendukung pengelolaan belanja rumah tangga Anda.",
    },
    {
      index: "03",
      title: "Pelayanan Ramah",
      description:
        "Tim KebutuhanKu siap membantu menanyakan produk, memeriksa ketersediaan stok, serta mendampingi proses pemesanan.",
    },
    {
      index: "04",
      title: "Belanja Praktis",
      description:
        "Satu tujuan untuk berbagai kebutuhan harian dengan jalur pemesanan cepat melalui konsultasi atau WhatsApp.",
    },
  ],

  gallery: [
    {
      id: "g-1",
      title: "Suasana Toko Modern",
      subtitle: "Penataan ruang belanja yang rapi dan nyaman.",
      image: "/src/assets/images/hero_kebutuhanku_store_1797991288723.jpg",
      fallbackImage: "/src/assets/images/gallery_retail_experience_1797991288703.jpg",
    },
    {
      id: "g-2",
      title: "Lorong Belanja Terorganisasi",
      subtitle: "Akses mudah menemukan kebutuhan tiap kategori.",
      image: "/src/assets/images/gallery_retail_experience_1797991288703.jpg",
      fallbackImage: "/src/assets/images/hero_kebutuhanku_store_1797991288723.jpg",
    },
    {
      id: "g-3",
      title: "Kebutuhan Dapur & Harian",
      subtitle: "Pilihan bahan pokok untuk keluarga di rumah.",
      image: "/src/assets/images/product_daily_bundle_1797991289226.jpg",
      fallbackImage: "/src/assets/images/product_food_beverage_1797991290991.jpg",
    },
    {
      id: "g-4",
      title: "Kurasi Perawatan & Kebersihan",
      subtitle: "Perlengkapan rumah dan pribadi dalam satu tempat.",
      image: "/src/assets/images/product_personal_care_1797991291627.jpg",
      fallbackImage: "/src/assets/images/product_cleaning_care_1797991291138.jpg",
    },
  ],

  /**
   * Sample testimonials structure — replace with verified real customer reviews
   * before publishing live. Clearly labeled in the UI as "Contoh Testimoni".
   */
  sampleTestimonials: [
    {
      id: "t-1",
      label: "Contoh Testimoni",
      quote:
        "Belanja kebutuhan rumah tangga jadi lebih hemat waktu karena produk harian, bahan makanan, dan perlengkapan bersih-bersih tersedia dalam satu tempat.",
      author: "Nama Pelanggan Contoh 1",
      role: "Pelanggan Rumah Tangga",
    },
    {
      id: "t-2",
      label: "Contoh Testimoni",
      quote:
        "Respons melalui WhatsApp memudahkan saya mengecek ketersediaan produk sebelum berbelanja sehingga rencana belanja mingguan berjalan lebih praktis.",
      author: "Nama Pelanggan Contoh 2",
      role: "Pekerja Profesional",
    },
    {
      id: "t-3",
      label: "Contoh Testimoni",
      quote:
        "Penataan produknya rapi dan pilihannya relevan untuk kebutuhan harian keluarga maupun keperluan kantor skala kecil.",
      author: "Nama Pelanggan Contoh 3",
      role: "Pelanggan Keluarga",
    },
  ],

  faq: [
    {
      question: "Produk apa saja yang tersedia di KebutuhanKu?",
      answer:
        "KebutuhanKu menyediakan berbagai kategori produk, termasuk kebutuhan rumah tangga, makanan dan minuman, produk kebersihan, dan perlengkapan pribadi.",
    },
    {
      question: "Bagaimana cara melakukan pemesanan?",
      answer:
        "Pelanggan dapat menghubungi tim KebutuhanKu melalui WhatsApp untuk menanyakan produk, ketersediaan, harga, dan proses pemesanan.",
    },
    {
      question: "Apakah harga produk selalu diperbarui?",
      answer:
        "Informasi harga yang tampil bersifat indikatif dan dapat berubah mengikuti ketersediaan produk serta kebijakan toko. Silakan hubungi tim KebutuhanKu untuk mendapatkan informasi harga terbaru.",
    },
    {
      question: "Bagaimana cara mengetahui ketersediaan produk?",
      answer:
        "Pelanggan dapat menghubungi KebutuhanKu melalui WhatsApp untuk memastikan stok produk sebelum melakukan pembelian.",
    },
  ],

  quickQuestions: [
    "Rekomendasi minuman dan bahan pokok di bawah Rp 25.000",
    "Berapa harga Air Mineral Aqua 600 ml dan beras 5 kg?",
    "Bandingkan produk kebersihan rumah yang tersedia",
    "Bagaimana cara memesan lewat keranjang & WhatsApp?",
  ],
};

/**
 * Helper to format Indonesian Rupiah safely
 */
export function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Helper to build a safe WhatsApp link from configuration
 */
export function buildWhatsAppUrl(message) {
  const digits = String(APP_CONFIG.contact.whatsapp || "").replace(/\D/g, "");
  const encoded = encodeURIComponent(
    message || `Halo ${APP_CONFIG.brandName}, saya ingin menanyakan informasi produk dan ketersediaan.`
  );
  return `https://wa.me/${digits}?text=${encoded}`;
}
