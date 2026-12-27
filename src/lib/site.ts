import type { IconName } from "@/components/Icon";

// Satu tempat untuk semua info bisnis (sumber: brosur resmi Sincerely, Cats).
// Ubah harga, syarat, atau kontak di sini; semua halaman ikut berubah.

// Alamat website. Di Vercel terisi otomatis; isi NEXT_PUBLIC_SITE_URL jika ingin memaksa domain tertentu.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  name: "Sincerely, Cats",
  tagline: "Cat Hotel & Trinkets",
  description:
    "Cat hotel dan penitipan kucing di Tangerang Selatan. Kabin ber-AC, CCTV 24 jam, kabar harian, gratis antar-jemput di bawah 5 km. Mulai Rp 70.000 per malam.",
  whatsapp: "6287890202908",
  whatsappDisplay: "+62 878-9020-2908",
  instagram: "sincerelycats__",
  address: "Jl. Nusa Jaya No. 207B, Tangerang Selatan",
  landmark: "deket stasiun Pd. Ranji",
  hours: { days: "Senin–Minggu", opens: "10.00", closes: "17.00" },
};

// Titik lokasi "Sincerely Cats" di Google Maps.
export const geo = { latitude: -6.2753256, longitude: 106.7436035 };
export const mapsUrl =
  "https://www.google.com/maps/place/Sincerely+Cats/@-6.2753256,106.7436035,17z/data=!4m6!3m5!1s0x2e69f1b89952b093:0x7c9c4a21233f174b!8m2!3d-6.2753256!4d106.7436035!16s%2Fg%2F11zftzmbwl";
export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const bookingLink = waLink(
  [
    "Halo Sincerely, Cats! Saya mau booking Cat Hotel.",
    "",
    "Nama anabul:",
    "Umur:",
    "Tanggal check-in:",
    "Tanggal check-out:",
    "Perlu antar-jemput (ya/tidak):",
  ].join("\n"),
);

export const nav = [
  { href: "/", label: "Beranda" },
  { href: "/cat-hotel", label: "Cat Hotel" },
  { href: "/trinkets", label: "Trinkets" },
  { href: "/kontak", label: "Kontak" },
];

export const rates = [
  { name: "Weekday", price: "Rp 70.000", note: "Hari biasa" },
  { name: "Weekend", price: "Rp 90.000", note: "Akhir pekan" },
  { name: "Peak season", price: "Rp 100.000", note: "Libur sekolah, libur nasional, dan tanggal ramai" },
];

export const addOns: { icon: IconName; name: string; price: string; note: string }[] = [
  { icon: "scissors", name: "Potong kuku", price: "Rp 20.000", note: "" },
  { icon: "camera", name: "Akses CCTV pribadi", price: "Rp 50.000", note: "flat per 7 hari" },
];

export const facilities: { icon: IconName; title: string }[] = [
  { icon: "cabin", title: "Kabin kayu luas" },
  { icon: "snow", title: "Ruangan ber-AC" },
  { icon: "camera", title: "CCTV 24 jam" },
  { icon: "litter", title: "Pasir tofu" },
  { icon: "sparkle", title: "Bersih tiap hari" },
  { icon: "chat", title: "Kabar 2x sehari" },
];

export const stayTimes = { checkIn: "14.00", checkOut: "12.00" };

export const bringItems: { icon: IconName; title: string }[] = [
  { icon: "book", title: "Buku vaksin" },
  { icon: "food", title: "Makanan" },
  { icon: "carrier", title: "Pet cargo" },
  { icon: "toy", title: "Mainan & selimut" },
];

export const requirements = [
  "Umur minimal 3 bulan",
  "Bebas jamur, kutu, dan penyakit menular",
  "Sudah vaksin, minimal yang pertama",
  "Tidak birahi, hamil, atau menyusui",
  "Tidak sedang berobat penyakit serius (paru, jantung, ginjal, dll.)",
  "Sudah diberi obat kutu sebelum menginap",
];

export const care = [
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
];

export const policies = [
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
];

// Membuka tab ulasan di Google Maps.
export const reviewsUrl =
  "https://www.google.com/maps/place/Sincerely+Cats/@-6.2753256,106.7436035,17z/data=!4m8!3m7!1s0x2e69f1b89952b093:0x7c9c4a21233f174b!8m2!3d-6.2753256!4d106.7436035!9m1!1b1!16s%2Fg%2F11zftzmbwl";

// Disalin apa adanya dari ulasan Google Maps.
export const reviews = [
  {
    name: "Kinanti “Kee” Salsabila",
    stars: 5,
    text: "cat hotel terbaiiiiik se-bintaro🥹 🫶🏼 aku baru pertama kali tenaaaaang ninggalin anabul selama ini. plus mereka ngasih additional option cctv 24hr di dalam kandang jadi aku bisa check anabul setiap saat.\n\nmaverick ini banyak “demand” dan requestnya dan selama nginep 6 hari, tim sincerelycats ikut beradaptasi bareng maverick. selalu ada update dan foto/videonya banyak. thank you so much kak alika dan kak sheila!!! we’ll definitely be back (if you’ll have mave…🙏🏼) 💗",
  },
  {
    name: "AR",
    stars: 5,
    text: "ini kayaknya pet hotel ter the besttt deh, aku bela2in jauh2 ke bintarooo demi nginepin disini. pet hotel tp service resorttt jd kucingku ga stres. tiap hari diajak main, kenalan sm kucing2 lain, cuddle, dll. bener2 dirawatttt dan tiap hari dikabarin terus, dikasih cctv access. makasih banyak yaaa kakak2 sincerely cats, smg rejekinya lancarrr jaya terusss 💗 💗 🥹 🐈‍⬛",
  },
  {
    name: "mai",
    stars: 5,
    text: "Thank you Sincerely Cats! tempatnya nyaman bangett, caretakers ramah banget and we can tell theyre passionate as well, so far dapet update lengkap 3x sehari terkait kondisi kucing kita disana. Semoga konsisten yaa servicesnyaa. Please do consider this hotel for your cats 🤍 🙏",
  },
  {
    name: "Mustafa Jamal",
    stars: 5,
    text: "So far thats the best place which can makes u leave ur cat there and u sure 100% ur cat will feel home.\nNice people, they love cats genuinely, so clean so caring.\nThat was my first time and of course not the last.",
  },
  {
    name: "Andiani Patricia",
    stars: 5,
    text: "Anak anak happy nginep disini, selain tempatnya aesthetic, terpercaya karena ada cctvnya masing22, terus kakak kakaknya ngajak main tiap hari dan kelihatan sayang sama mrekaa, sangat rekomen yaaa ini tempat💗",
  },
  {
    name: "Uge Buhanoerdin",
    stars: 5,
    text: "The best Pet Hotel around Bintaro. The staff has very respectful & helpul. Felt like home, Look My cat into this place so much. Will drop My Cat soon, See you Sincerely Cats 😸 …",
  },
];
