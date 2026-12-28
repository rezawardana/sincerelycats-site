import Image from "next/image";
import { Paws, Squiggle } from "@/components/Doodles";
import { mascot } from "@/lib/images";
import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { instagramUrl } from "@/lib/site";

export function Trinkets({ locale }: { locale: Locale }) {
  const t = content[locale].trinkets;
  return (
    <section className="relative mx-auto max-w-2xl px-4 py-20 text-center md:py-28">
      <Paws className="absolute left-2 top-8 w-28 text-orange/70" />
      <Image src={mascot} alt="" className="mx-auto w-44 -rotate-6" />
      <h1 className="mt-10 font-display text-5xl font-bold leading-none md:text-6xl">
        Trinkets <Squiggle>{t.mark}</Squiggle>
      </h1>
      <p className="mt-7 text-lg">{t.lead}</p>
      <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-block rounded-full bg-ink px-6 py-3 font-bold text-cream">
        {t.button}
      </a>
    </section>
  );
}
