import Image from "next/image";
import Link from "next/link";
import { Paws, Squiggle, Wave } from "@/components/Doodles";
import { Facilities, Rates } from "@/components/HotelSections";
import { Photo } from "@/components/Photo";
import { Polaroid } from "@/components/Polaroid";
import { Reviews } from "@/components/Reviews";
import { WaButton } from "@/components/WaButton";
import { img, mascot } from "@/lib/images";
import { content, shortPrice } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";
import { prices, reviewsUrl } from "@/lib/site";

const gallery = [
  { src: img.catWhite, tilt: "-rotate-3" },
  { src: img.catWindow, tilt: "rotate-2" },
  { src: img.careLap, tilt: "-rotate-1" },
  { src: img.catEating, tilt: "rotate-3" },
];

const h2 = "text-center font-display text-4xl font-bold md:text-5xl";

export function Home({ locale }: { locale: Locale }) {
  const c = content[locale];
  const t = c.home;
  return (
    <div className="overflow-x-clip">
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-12 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="font-display font-bold">
            <span className="mb-4 block w-fit rounded-full bg-sand px-4 py-1.5 text-base">{t.badge}</span>
            <span className="block text-5xl leading-none md:text-6xl lg:text-7xl">
              {t.titleTop}
              <br />
              {t.titleStart} <Squiggle>{t.titleMark}</Squiggle>
            </span>
          </h1>
          <p className="mt-7 max-w-sm text-lg">{t.lead}</p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <WaButton href={c.booking}>{c.bookingViaWa}</WaButton>
            <Link href={localePath(locale, "/cat-hotel")} className="font-bold underline decoration-orange decoration-2 underline-offset-4">
              {t.priceLink}
            </Link>
          </div>
          <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex flex-wrap items-center gap-x-2 rounded-2xl bg-white px-4 py-3 shadow-sm hover:bg-sand">
            <span className="text-xl tracking-wider text-orange" aria-hidden>★★★★★</span>
            <span className="font-bold underline underline-offset-4">{t.reviewBadge}</span>
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <Photo src={img.cabinDetail} alt={c.alt.hero} preload className="aspect-[4/5] !rounded-t-full !rounded-b-3xl" sizes="(min-width: 768px) 40vw, 90vw" />
          <Image src={mascot} alt="" className="absolute -left-2 top-4 w-24 -rotate-12 drop-shadow-lg md:-left-10 md:w-32" />
          <Polaroid src={img.catPortrait} alt={c.alt.portrait} preload className="absolute -bottom-8 -right-2 w-32 rotate-6 md:-right-8 md:w-40" sizes="160px" />
          <p className="absolute -bottom-6 left-2 -rotate-6 rounded-2xl bg-orange px-4 py-2 font-display font-bold leading-none shadow-lg md:-left-6">
            <span className="text-sm">{t.from}</span>
            <span className="block text-3xl">{shortPrice(locale, prices.weekday)}</span>
            <span className="text-sm">{c.perNight}</span>
          </p>
        </div>
      </section>

      <Wave className="text-sand" />
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="sr-only">{t.facilities}</h2>
          <Facilities locale={locale} />
        </div>
      </section>
      <Wave className="text-sand" flip />

      <section className="mx-auto max-w-4xl px-4 py-14">
        <h2 className={h2}>{t.rates}</h2>
        <Rates locale={locale} />
      </section>

      <Reviews locale={locale} />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className={h2}>{t.gallery}</h2>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {gallery.map((g, i) => (
            <Polaroid key={i} src={g.src} alt={c.alt.gallery[i]} caption={t.captions[i]} className={g.tilt} />
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-3xl px-4 pb-20 pt-10 text-center">
        <Paws className="absolute left-0 top-0 w-28 text-orange/70 md:-left-12" />
        <Image src={mascot} alt="" className="mx-auto w-36" />
        <h2 className={`mt-6 ${h2}`}>{t.cta}</h2>
        <WaButton href={c.booking} className="mt-7 px-8 py-4 text-lg">{t.ctaButton}</WaButton>
      </section>
    </div>
  );
}
