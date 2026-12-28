import type { Locale } from "@/lib/i18n";
import { prices, site, stayTimes, waLink } from "@/lib/site";

// Semua kalimat di website. Ubah satu bahasa? Ubah juga pasangannya.

const id = {
  number: "id-ID",
  thousand: "rb",
  description:
    "Cat hotel dan penitipan kucing di Tangerang Selatan. Kabin ber-AC, CCTV 24 jam, kabar harian, gratis antar-jemput di bawah 5 km. Mulai Rp 70.000 per malam.",
  meta: {
    home: "Cat Hotel Tangerang Selatan",
    hotelTitle: "Harga dan Syarat Penitipan Kucing",
    hotelDescription:
      "Harga cat hotel mulai Rp 70.000 per malam di Tangerang Selatan. Lihat fasilitas, jam check-in, syarat menginap, dan kebijakan pembatalan.",
    contactTitle: "Alamat dan Kontak",
    contactDescription: `Alamat dan kontak ${site.name}: ${site.address}, WhatsApp ${site.whatsappDisplay}.`,
    trinketsDescription: "Koleksi trinkets Sincerely, Cats segera hadir di website.",
  },
  menu: "Menu utama",
  nav: { home: "Beranda", hotel: "Cat Hotel", trinkets: "Trinkets", contact: "Kontak" },
  hello: waLink("Halo Sincerely, Cats!"),
  booking: waLink(
    [
      "Halo Sincerely, Cats! Saya mau booking Cat Hotel.",
      "",
      "Nama anabul:",
      "Umur:",
      "Tanggal check-in:",
      "Tanggal check-out:",
      "Perlu antar-jemput (ya/tidak):",
    ].join("\n"),
  ),
  bookingViaWa: "Booking via WhatsApp",
  perNight: "per malam",
  freePickup: "Gratis antar-jemput di bawah 5 km",
  rateNames: {
    weekday: { name: "Weekday", note: "Hari biasa" },
    weekend: { name: "Weekend", note: "Akhir pekan" },
    peak: { name: "Peak season", note: "Libur sekolah, libur nasional, dan tanggal ramai" },
  },
  facilities: ["Kabin kayu luas", "Ruangan ber-AC", "CCTV 24 jam", "Pasir tofu", "Bersih tiap hari", "Kabar 2x sehari"],
  home: {
    badge: "Cat hotel di Tangerang Selatan",
    titleTop: "Kamu pergi,",
    titleStart: "anabul",
    titleMark: "santai.",
    lead: "Kabin ber-AC, CCTV 24 jam, dan kabar anabul dua kali sehari.",
    priceLink: "Harga & syarat",
    reviewBadge: "Baca ulasan pawrent di Google",
    from: "mulai",
    facilities: "Fasilitas cat hotel",
    rates: "Harga nginap",
    gallery: "Ngapain aja di sini?",
    captions: ["tidur siang", "ronda jendela", "dipangku", "nyam nyam"],
    cta: "Mau liburan? Titip aja.",
    ctaButton: "Cek tanggal kosong",
  },
  alt: {
    hero: "Dua kucing di kabin kayu bertingkat",
    portrait: "Kucing putih duduk manis",
    gallery: ["Kucing putih tidur di kabin", "Kucing melihat ke luar jendela", "Staf memangku kucing abu-abu", "Kucing abu-abu sedang makan"],
    cabins: "Deretan kabin kayu berpintu kaca",
    brush: "Kucing putih sedang disisir",
    storefront: "Tampak depan gedung Sincerely, Cats",
  },
  reviews: {
    title: "Kata para pawrent",
    stars: (n: number) => `${n} dari 5 bintang`,
    all: "Semua ulasan di Google Maps",
  },
  hotel: {
    titleTop: "Cat Hotel:",
    titleStart: "harga &",
    titleMark: "syarat",
    lead: "Semua yang perlu kamu tahu sebelum menitipkan.",
    prices: "Harga",
    addOns: [
      { name: "Potong kuku", note: "" },
      { name: "Akses CCTV pribadi", note: "flat per 7 hari" },
    ],
    howTo: "Cara booking",
    steps: [
      { title: "Chat kami", text: "Kirim tanggalnya" },
      { title: "Bayar DP 50%", text: "Transfer BCA" },
      { title: "Antar anabul", text: `Check-in ${stayTimes.checkIn}` },
    ],
    checkOut: `Check-out ${stayTimes.checkOut}. Mau lebih awal atau lebih lambat? Bilang dulu ya.`,
    facilities: "Fasilitas",
    requirementsTitle: "Boleh nginap kalau...",
    requirements: [
      "Umur minimal 3 bulan",
      "Bebas jamur, kutu, dan penyakit menular",
      "Sudah vaksin, minimal yang pertama",
      "Tidak birahi, hamil, atau menyusui",
      "Tidak sedang berobat penyakit serius (paru, jantung, ginjal, dll.)",
      "Sudah diberi obat kutu sebelum menginap",
    ],
    bringTitle: "Jangan lupa bawa",
    bring: ["Buku vaksin", "Makanan", "Pet cargo", "Mainan & selimut"],
    details: "Detail lengkapnya",
    careTitle: "Perawatan harian",
    care: [
      {
        title: "Makan dan minum",
        items: [
          "Pemilik menyiapkan dan membawa makanan dari rumah.",
          "Anabul diberi makan sesuai jadwal yang disepakati.",
          "Kami tidak menerima makanan yang perlu dimasak dulu, misalnya ayam atau ikan rebus.",
          "Jika makanan habis selama menginap, pemilik diharapkan mengirim stok tambahan.",
          "Boleh menitipkan snack atau vitamin, kecuali vitamin atau suplemen oral.",
          "Air minum bersih kami sediakan.",
        ],
      },
      {
        title: "Waktu bermain",
        items: [
          "Anabul bermain di luar kabin saat toko tutup atau di jam istirahat.",
          "Anabul yang agresif mungkin tidak bisa bermain di luar kabin jika berisiko bagi staf atau hewan lain.",
        ],
      },
      {
        title: "Kebersihan",
        items: [
          "Semua kabin disapu dan didisinfeksi setiap hari.",
          "Mangkuk makan dan minum dicuci dan diganti setiap hari.",
          "Litter box disekop setiap hari.",
        ],
      },
      {
        title: "Kabar untuk pemilik",
        items: [
          "Update kondisi anabul minimal dua kali sehari.",
          "Pemilik bisa menjadwalkan video call dengan anabulnya selama jam operasional hotel.",
        ],
      },
    ],
    policiesTitle: "Pembayaran & pembatalan",
    policies: [
      {
        title: "Pembayaran",
        items: [
          "DP 50% dibayar saat reservasi.",
          "Pembayaran melalui transfer BCA. Detail rekening kami kirim lewat WhatsApp resmi.",
          "Sisa pembayaran dilunasi saat check-out.",
        ],
      },
      {
        title: "Ubah jadwal",
        items: [
          "Tidak ada biaya tambahan, selama kabin tersedia di tanggal yang diinginkan.",
          "Maksimal 2 bulan setelah tanggal menginap awal (tidak termasuk peak season).",
          "DP berlaku maksimal 2 bulan dari tanggal menginap awal. Masa berlaku tidak diperpanjang mengikuti tanggal baru.",
          "DP hangus jika tanggal baru lebih dari 2 bulan setelah tanggal menginap awal.",
          "DP hangus jika hotel penuh saat permintaan ubah jadwal diajukan, jadi sebaiknya konfirmasi tanggal baru secepatnya.",
        ],
      },
      {
        title: "Pembatalan dan refund",
        items: [
          "Batal minimal 7 hari sebelum tanggal menginap: DP kembali 100%.",
          "Batal kurang dari 7 hari sebelum tanggal menginap: DP kembali 70%.",
          "Kami berhak membatalkan reservasi jika saat pemeriksaan check-in anabul menunjukkan tanda sakit atau tidak memenuhi syarat. Dalam hal ini DP tidak dikembalikan.",
          "Biaya administrasi refund ke bank selain BCA ditanggung pelanggan.",
        ],
      },
    ],
    bookNow: "Booking sekarang",
  },
  contact: {
    titleStart: "Yuk,",
    titleMark: "mampir.",
    hours: `Buka Senin–Minggu, ${site.hours.opens}–${site.hours.closes}`,
    maps: "Buka di Google Maps",
    landmark: "(deket stasiun Pd. Ranji)",
    caption: "cari gedung ini",
  },
  trinkets: {
    mark: "segera hadir",
    lead: "Barang-barang lucunya lagi disiapkan.",
    button: `Intip di @${site.instagram}`,
  },
};

export type Content = typeof id;

const en: Content = {
  number: "en-US",
  thousand: "k",
  description:
    "Cat hotel and cat boarding in South Tangerang, near Bintaro. Air-conditioned cabins, 24-hour CCTV, daily updates, free pickup within 5 km. From Rp 70,000 per night.",
  meta: {
    home: "Cat Hotel & Cat Boarding in South Tangerang",
    hotelTitle: "Cat Boarding Rates and Requirements",
    hotelDescription:
      "Cat hotel rates from Rp 70,000 per night in South Tangerang. See facilities, check-in times, boarding requirements, and the cancellation policy.",
    contactTitle: "Address and Contact",
    contactDescription: `Address and contact for ${site.name}: ${site.address}, WhatsApp ${site.whatsappDisplay}.`,
    trinketsDescription: "Sincerely, Cats trinkets are coming soon to the website.",
  },
  menu: "Main menu",
  nav: { home: "Home", hotel: "Cat Hotel", trinkets: "Trinkets", contact: "Contact" },
  hello: waLink("Hi Sincerely, Cats!"),
  booking: waLink(
    [
      "Hi Sincerely, Cats! I'd like to book the Cat Hotel.",
      "",
      "Cat's name:",
      "Age:",
      "Check-in date:",
      "Check-out date:",
      "Need pickup and drop-off (yes/no):",
    ].join("\n"),
  ),
  bookingViaWa: "Book via WhatsApp",
  perNight: "per night",
  freePickup: "Free pickup and drop-off within 5 km",
  rateNames: {
    weekday: { name: "Weekday", note: "Regular days" },
    weekend: { name: "Weekend", note: "Weekends" },
    peak: { name: "Peak season", note: "School holidays, public holidays, and busy dates" },
  },
  facilities: ["Roomy wooden cabins", "Air-conditioned room", "24-hour CCTV", "Tofu litter", "Cleaned daily", "Updates twice a day"],
  home: {
    badge: "Cat hotel in South Tangerang",
    titleTop: "You're away,",
    titleStart: "your cat",
    titleMark: "relaxes.",
    lead: "Air-conditioned cabins, 24-hour CCTV, and news about your cat twice a day.",
    priceLink: "Rates & requirements",
    reviewBadge: "Read pet parents' reviews on Google",
    from: "from",
    facilities: "Cat hotel facilities",
    rates: "Nightly rates",
    gallery: "What goes on here?",
    captions: ["nap time", "window watch", "lap time", "nom nom"],
    cta: "Going on holiday? We've got them.",
    ctaButton: "Check availability",
  },
  alt: {
    hero: "Two cats in a tiered wooden cabin",
    portrait: "White cat sitting politely",
    gallery: ["White cat sleeping in a cabin", "Cat looking out of the window", "Staff member holding a grey cat on their lap", "Grey cat eating"],
    cabins: "A row of wooden cabins with glass doors",
    brush: "White cat being brushed",
    storefront: "Front of the Sincerely, Cats building",
  },
  reviews: {
    title: "What pet parents say",
    stars: (n: number) => `${n} out of 5 stars`,
    all: "All reviews on Google Maps",
  },
  hotel: {
    titleTop: "Cat Hotel:",
    titleStart: "rates &",
    titleMark: "rules",
    lead: "Everything you need to know before your cat stays.",
    prices: "Rates",
    addOns: [
      { name: "Nail trim", note: "" },
      { name: "Private CCTV access", note: "flat rate per 7 days" },
    ],
    howTo: "How to book",
    steps: [
      { title: "Message us", text: "Send your dates" },
      { title: "Pay 50% deposit", text: "BCA bank transfer" },
      { title: "Drop off your cat", text: `Check-in ${stayTimes.checkIn}` },
    ],
    checkOut: `Check-out ${stayTimes.checkOut}. Need to come earlier or later? Just let us know first.`,
    facilities: "Facilities",
    requirementsTitle: "Your cat can stay if...",
    requirements: [
      "At least 3 months old",
      "Free from fungus, fleas, and contagious diseases",
      "Vaccinated, at least the first dose",
      "Not in heat, pregnant, or nursing",
      "Not being treated for a serious illness (lung, heart, kidney, etc.)",
      "Given flea treatment before the stay",
    ],
    bringTitle: "Don't forget to bring",
    bring: ["Vaccination book", "Food", "Pet carrier", "Toys & blanket"],
    details: "The full details",
    careTitle: "Daily care",
    care: [
      {
        title: "Food and water",
        items: [
          "Owners prepare and bring food from home.",
          "Cats are fed on the agreed schedule.",
          "We don't accept food that has to be cooked first, such as boiled chicken or fish.",
          "If the food runs out during the stay, owners are expected to send more.",
          "You may leave snacks or vitamins with us, except oral vitamins or supplements.",
          "We provide clean drinking water.",
        ],
      },
      {
        title: "Play time",
        items: [
          "Cats play outside their cabins while the shop is closed or during break hours.",
          "Aggressive cats may not be able to play outside their cabin if it puts staff or other animals at risk.",
        ],
      },
      {
        title: "Cleanliness",
        items: [
          "All cabins are swept and disinfected every day.",
          "Food and water bowls are washed and replaced every day.",
          "Litter boxes are scooped every day.",
        ],
      },
      {
        title: "Updates for owners",
        items: [
          "Updates on your cat at least twice a day.",
          "You can schedule a video call with your cat during hotel operating hours.",
        ],
      },
    ],
    policiesTitle: "Payment & cancellation",
    policies: [
      {
        title: "Payment",
        items: [
          "A 50% deposit is paid when you reserve.",
          "Payment is by BCA bank transfer. We send the account details through our official WhatsApp.",
          "The balance is paid at check-out.",
        ],
      },
      {
        title: "Rescheduling",
        items: [
          "No extra fee, as long as a cabin is available on the new dates.",
          "No later than 2 months after the original stay date (peak season not included).",
          "The deposit is valid for up to 2 months from the original stay date. This period is not extended to match the new date.",
          "The deposit is forfeited if the new date is more than 2 months after the original stay date.",
          "The deposit is forfeited if the hotel is full when you ask to reschedule, so please confirm new dates as soon as possible.",
        ],
      },
      {
        title: "Cancellation and refunds",
        items: [
          "Cancel at least 7 days before the stay date: 100% of the deposit is refunded.",
          "Cancel less than 7 days before the stay date: 70% of the deposit is refunded.",
          "We may cancel a reservation if your cat shows signs of illness or does not meet the requirements at the check-in inspection. In this case the deposit is not refunded.",
          "Transfer fees for refunds to banks other than BCA are paid by the customer.",
        ],
      },
    ],
    bookNow: "Book now",
  },
  contact: {
    titleStart: "Come",
    titleMark: "say hi.",
    hours: `Open Monday–Sunday, ${site.hours.opens}–${site.hours.closes}`,
    maps: "Open in Google Maps",
    landmark: "(near Pondok Ranji station)",
    caption: "look for this building",
  },
  trinkets: {
    mark: "coming soon",
    lead: "The cute things are still being prepared.",
    button: `Peek at @${site.instagram}`,
  },
};

export const content: Record<Locale, Content> = { id, en };

export const rupiah = (locale: Locale, amount: number) => `Rp ${amount.toLocaleString(content[locale].number)}`;
export const shortPrice = (locale: Locale, amount: number) => `${amount / 1000}${content[locale].thousand}`;
export const rateKeys = ["weekday", "weekend", "peak"] as const;
export const addOnPrices = [prices.nailTrim, prices.cctv];
