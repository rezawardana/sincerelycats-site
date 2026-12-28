import { Icon } from "@/components/Icon";
import { content, rateKeys, shortPrice } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { facilityIcons, prices } from "@/lib/site";

const tones = [
  "bg-white md:-rotate-2",
  "bg-orange text-ink md:rotate-1 md:-translate-y-3",
  "bg-ink text-cream md:-rotate-1",
];

export function Rates({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {rateKeys.map((key, i) => (
          <div key={key} className={`relative rounded-3xl p-6 text-center shadow-lg shadow-ink/10 ${tones[i]}`}>
            <h3 className="font-display text-2xl font-bold">{c.rateNames[key].name}</h3>
            <p className="my-3 border-y-2 border-dashed border-current/30 py-4">
              <span className="font-display text-5xl font-bold">{shortPrice(locale, prices[key])}</span>
              <span className="block text-sm font-semibold">{c.perNight}</span>
            </p>
            <p className="text-sm font-semibold">{c.rateNames[key].note}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border-2 border-dashed border-ink/40 px-5 py-3 font-bold">
        <Icon name="car" className="h-8 w-8 text-accent" />
        {c.freePickup}
      </p>
    </>
  );
}

export function Facilities({ locale }: { locale: Locale }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
      {content[locale].facilities.map((title, i) => (
        <li key={title} className="group flex flex-col items-center gap-3 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-cream text-ink motion-safe:transition-transform motion-safe:group-hover:-rotate-12">
            <Icon name={facilityIcons[i]} className="h-9 w-9" />
          </span>
          <span className="font-display text-lg font-bold leading-tight">{title}</span>
        </li>
      ))}
    </ul>
  );
}
