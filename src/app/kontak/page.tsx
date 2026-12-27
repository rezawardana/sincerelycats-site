import type { Metadata } from "next";
import { Squiggle } from "@/components/Doodles";
import { Icon, type IconName } from "@/components/Icon";
import { Polaroid } from "@/components/Polaroid";
import { img } from "@/lib/images";
import { instagramUrl, mapsUrl, site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Alamat dan Kontak",
  description: `Alamat dan kontak ${site.name}: ${site.address}, WhatsApp ${site.whatsappDisplay}.`,
  alternates: { canonical: "/kontak" },
};

const contacts: { icon: IconName; label: string; value: string; note?: string; href: string }[] = [
  { icon: "chat", label: "WhatsApp", value: site.whatsappDisplay, href: waLink("Halo Sincerely, Cats!") },
  { icon: "pin", label: "Buka di Google Maps", value: site.address, note: `(${site.landmark})`, href: mapsUrl },
  { icon: "insta", label: "Instagram", value: `@${site.instagram}`, href: instagramUrl },
];

export default function KontakPage() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-12 overflow-x-clip px-4 py-14 md:grid-cols-2">
      <div>
        <h1 className="font-display text-5xl font-bold leading-none md:text-6xl">
          Yuk, <Squiggle>mampir.</Squiggle>
        </h1>
        <p className="mt-8 inline-block -rotate-2 rounded-2xl bg-orange px-5 py-3 font-display text-xl font-bold">
          Buka {site.hours.days}, {site.hours.opens}–{site.hours.closes}
        </p>
        <ul className="mt-6 space-y-4">
          {contacts.map((c) => (
            <li key={c.label}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm hover:bg-sand">
                <Icon name={c.icon} className="h-10 w-10 text-accent" />
                <span>
                  <span className="block text-sm font-semibold">{c.label}</span>
                  <span className="font-display text-xl font-bold">{c.value}</span>
                  {c.note && <span className="block text-sm font-semibold">{c.note}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Polaroid src={img.storefront} alt="Tampak depan gedung Sincerely, Cats" aspect="aspect-[4/5]" caption="cari gedung ini" preload className="mx-auto w-full max-w-sm rotate-2" sizes="(min-width: 768px) 384px, 90vw" />
    </section>
  );
}
