import { Squiggle } from "@/components/Doodles";
import { Icon, type IconName } from "@/components/Icon";
import { Polaroid } from "@/components/Polaroid";
import { img } from "@/lib/images";
import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { instagramUrl, mapsUrl, site } from "@/lib/site";

export function Kontak({ locale }: { locale: Locale }) {
  const c = content[locale];
  const t = c.contact;
  const contacts: { icon: IconName; label: string; value: string; note?: string; href: string }[] = [
    { icon: "chat", label: "WhatsApp", value: site.whatsappDisplay, href: c.hello },
    { icon: "pin", label: t.maps, value: site.address, note: t.landmark, href: mapsUrl },
    { icon: "insta", label: "Instagram", value: `@${site.instagram}`, href: instagramUrl },
  ];
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-12 overflow-x-clip px-4 py-14 md:grid-cols-2">
      <div>
        <h1 className="font-display text-5xl font-bold leading-none md:text-6xl">
          {t.titleStart} <Squiggle>{t.titleMark}</Squiggle>
        </h1>
        <p className="mt-8 inline-block -rotate-2 rounded-2xl bg-orange px-5 py-3 font-display text-xl font-bold">
          {t.hours}
        </p>
        <ul className="mt-6 space-y-4">
          {contacts.map((item) => (
            <li key={item.label}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm hover:bg-sand">
                <Icon name={item.icon} className="h-10 w-10 text-accent" />
                <span>
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className="font-display text-xl font-bold">{item.value}</span>
                  {item.note && <span className="block text-sm font-semibold">{item.note}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Polaroid src={img.storefront} alt={c.alt.storefront} aspect="aspect-[4/5]" caption={t.caption} preload className="mx-auto w-full max-w-sm rotate-2" sizes="(min-width: 768px) 384px, 90vw" />
    </section>
  );
}
