import { Squiggle, Wave } from "@/components/Doodles";
import { Facilities, Rates } from "@/components/HotelSections";
import { Icon } from "@/components/Icon";
import { Polaroid } from "@/components/Polaroid";
import { WaButton } from "@/components/WaButton";
import { img } from "@/lib/images";
import { addOnPrices, content, rupiah } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { bringIcons } from "@/lib/site";

const h2 = "text-center font-display text-4xl font-bold md:text-5xl";
const addOnIcons = ["scissors", "camera"] as const;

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

export function CatHotel({ locale }: { locale: Locale }) {
  const c = content[locale];
  const t = c.hotel;
  return (
    <div className="overflow-x-clip">
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-12 md:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl font-bold leading-none md:text-6xl">
            {t.titleTop}
            <br />
            {t.titleStart} <Squiggle>{t.titleMark}</Squiggle>
          </h1>
          <p className="mt-6 text-lg">{t.lead}</p>
          <WaButton href={c.booking} className="mt-6 px-6 py-3">{c.bookingViaWa}</WaButton>
        </div>
        <div className="flex items-start justify-center">
          <Polaroid src={img.cabins} alt={c.alt.cabins} preload className="w-1/2 -rotate-6" />
          <Polaroid src={img.careBrush} alt={c.alt.brush} preload className="-ml-4 mt-10 w-1/2 rotate-3" />
        </div>
      </section>

      <Wave className="text-sand" />
      <section className="bg-sand">
        <div className="mx-auto max-w-4xl px-4 py-12">
          <h2 className={h2}>{t.prices}</h2>
          <Rates locale={locale} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.addOns.map((a, i) => (
              <li key={a.name} className="flex items-center gap-4 rounded-2xl bg-cream p-4">
                <Icon name={addOnIcons[i]} className="h-9 w-9 text-accent" />
                <span>
                  <span className="block font-bold">+ {a.name}</span>
                  {rupiah(locale, addOnPrices[i])} {a.note}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Wave className="text-sand" flip />

      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className={h2}>{t.howTo}</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-3">
          {t.steps.map((s, i) => (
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
          {t.checkOut}
        </p>
      </section>

      <section className="bg-ink py-14 text-cream [&_li>span:first-child]:bg-orange">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className={`${h2} mb-10`}>{t.facilities}</h2>
          <Facilities locale={locale} />
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-12 px-4 py-14 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold">{t.requirementsTitle}</h2>
          <ul className="mt-6 space-y-3">
            {t.requirements.map((r) => (
              <li key={r} className="flex items-start gap-3">
                <Icon name="check" className="h-6 w-6 text-accent" />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold">{t.bringTitle}</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4">
            {t.bring.map((title, i) => (
              <li key={title} className="flex flex-col items-center gap-2 rounded-3xl bg-sand p-5 text-center font-bold">
                <Icon name={bringIcons[i]} className="h-12 w-12 text-accent" />
                {title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-20">
        <h2 className={h2}>{t.details}</h2>
        <h3 className="mb-4 mt-10 font-display text-2xl font-bold">{t.careTitle}</h3>
        <Details items={t.care} />
        <h3 className="mb-4 mt-10 font-display text-2xl font-bold">{t.policiesTitle}</h3>
        <Details items={t.policies} />
        <div className="mt-12 text-center">
          <WaButton href={c.booking} className="px-8 py-4 text-lg">{t.bookNow}</WaButton>
        </div>
      </section>
    </div>
  );
}
