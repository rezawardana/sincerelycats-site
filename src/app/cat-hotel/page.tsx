import type { Metadata } from "next";
import { Squiggle, Wave } from "@/components/Doodles";
import { Facilities, Rates } from "@/components/HotelSections";
import { Icon } from "@/components/Icon";
import { Polaroid } from "@/components/Polaroid";
import { WaButton } from "@/components/WaButton";
import { img } from "@/lib/images";
import { addOns, bookingLink, bringItems, care, policies, requirements, stayTimes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Harga dan Syarat Penitipan Kucing",
  description:
    "Harga cat hotel mulai Rp 70.000 per malam di Tangerang Selatan. Lihat fasilitas, jam check-in, syarat menginap, dan kebijakan pembatalan.",
  alternates: { canonical: "/cat-hotel" },
};

const h2 = "text-center font-display text-4xl font-bold md:text-5xl";
const steps = [
  { title: "Chat kami", text: "Kirim tanggalnya" },
  { title: "Bayar DP 50%", text: "Transfer BCA" },
  { title: "Antar anabul", text: `Check-in ${stayTimes.checkIn}` },
];

function Details({ items }: { items: { title: string; items: string[] }[] }) {
  return (
    <div className="space-y-3">
      {items.map((p) => (
        <details key={p.title} className="group rounded-2xl bg-white px-5 shadow-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-xl font-bold">
            {p.title}
            <span className="text-3xl leading-none text-accent motion-safe:transition-transform group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <ul className="list-disc space-y-2 pb-5 pl-5 marker:text-orange">
            {p.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}

export default function CatHotelPage() {
  return (
    <div className="overflow-x-clip">
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-12 md:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl font-bold leading-none md:text-6xl">
            Cat Hotel:
            <br />
            harga & <Squiggle>syarat</Squiggle>
          </h1>
          <p className="mt-6 text-lg">Semua yang perlu kamu tahu sebelum menitipkan.</p>
          <WaButton href={bookingLink} className="mt-6 px-6 py-3">Booking via WhatsApp</WaButton>
        </div>
        <div className="flex items-start justify-center">
          <Polaroid src={img.cabins} alt="Deretan kabin kayu berpintu kaca" preload className="w-1/2 -rotate-6" />
          <Polaroid src={img.careBrush} alt="Kucing putih sedang disisir" preload className="-ml-4 mt-10 w-1/2 rotate-3" />
        </div>
      </section>

      <Wave className="text-sand" />
      <section className="bg-sand">
        <div className="mx-auto max-w-4xl px-4 py-12">
          <h2 className={h2}>Harga</h2>
          <Rates />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {addOns.map((a) => (
              <li key={a.name} className="flex items-center gap-4 rounded-2xl bg-cream p-4">
                <Icon name={a.icon} className="h-9 w-9 text-accent" />
                <span>
                  <span className="block font-bold">+ {a.name}</span>
                  {a.price} {a.note}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Wave className="text-sand" flip />

      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className={h2}>Cara booking</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="text-center">
              <span className="mx-auto grid h-16 w-16 -rotate-6 place-items-center rounded-2xl bg-ink font-display text-3xl font-bold text-cream">
                {i + 1}
              </span>
              <p className="mt-3 font-display text-2xl font-bold">{s.title}</p>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-center text-sm">
          Check-out {stayTimes.checkOut}. Mau lebih awal atau lebih lambat? Bilang dulu ya.
        </p>
      </section>

      <section className="bg-ink py-14 text-cream [&_li>span:first-child]:bg-orange">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={`${h2} mb-10`}>Fasilitas</h2>
          <Facilities />
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-12 px-4 py-14 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold">Boleh nginap kalau...</h2>
          <ul className="mt-6 space-y-3">
            {requirements.map((r) => (
              <li key={r} className="flex items-start gap-3">
                <Icon name="check" className="h-6 w-6 text-accent" />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold">Jangan lupa bawa</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4">
            {bringItems.map((b) => (
              <li key={b.title} className="flex flex-col items-center gap-2 rounded-3xl bg-sand p-5 text-center font-bold">
                <Icon name={b.icon} className="h-12 w-12 text-accent" />
                {b.title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-20">
        <h2 className={h2}>Detail lengkapnya</h2>
        <h3 className="mb-4 mt-10 font-display text-2xl font-bold">Perawatan harian</h3>
        <Details items={care} />
        <h3 className="mb-4 mt-10 font-display text-2xl font-bold">Pembayaran & pembatalan</h3>
        <Details items={policies} />
        <div className="mt-12 text-center">
          <WaButton href={bookingLink} className="px-8 py-4 text-lg">Booking sekarang</WaButton>
        </div>
      </section>
    </div>
  );
}
