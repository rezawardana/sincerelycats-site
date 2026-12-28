import type { IconName } from "@/components/Icon";

// Info bisnis yang sama untuk semua bahasa (sumber: brosur resmi Sincerely, Cats).
// Angka dan kontak diubah di sini; kalimatnya ada di content.ts (Indonesia dan Inggris).

// Alamat website. Di Vercel terisi otomatis; isi NEXT_PUBLIC_SITE_URL jika ingin memaksa domain tertentu.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  name: "Sincerely, Cats",
  tagline: "Cat Hotel & Trinkets",
  whatsapp: "6287890202908",
  whatsappDisplay: "+62 878-9020-2908",
  instagram: "sincerelycats__",
  address: "Jl. Nusa Jaya No. 207B, Tangerang Selatan",
  hours: { opens: "10.00", closes: "17.00" },
};

// Titik lokasi "Sincerely Cats" di Google Maps.
export const geo = { latitude: -6.2753256, longitude: 106.7436035 };
export const mapsUrl =
  "https://www.google.com/maps/place/Sincerely+Cats/@-6.2753256,106.7436035,17z/data=!4m6!3m5!1s0x2e69f1b89952b093:0x7c9c4a21233f174b!8m2!3d-6.2753256!4d106.7436035!16s%2Fg%2F11zftzmbwl";
export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Harga dalam rupiah. Urutan mengikuti nama di content.ts.
export const prices = { weekday: 70000, weekend: 90000, peak: 100000, nailTrim: 20000, cctv: 50000 };

export const facilityIcons: IconName[] = ["cabin", "snow", "camera", "litter", "sparkle", "chat"];
export const bringIcons: IconName[] = ["book", "food", "carrier", "toy"];
export const stayTimes = { checkIn: "14.00", checkOut: "12.00" };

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
