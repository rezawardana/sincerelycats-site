import Image from "next/image";
import Link from "next/link";
import { logo } from "@/lib/images";
import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { navItems } from "@/lib/nav";
import { instagramUrl, mapsUrl, site } from "@/lib/site";

const external = { target: "_blank", rel: "noopener noreferrer", className: "hover:underline" };

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="mt-auto bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <Image src={logo.white} alt="" className="h-14 w-auto" />
          <p className="mt-3 font-display text-2xl font-bold">{site.name}</p>
          <p className="text-sm text-cream/80">{site.tagline}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {navItems(locale).map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2 text-sm">
          <li>
            <a href={mapsUrl} {...external}>{site.address}</a>
          </li>
          <li>
            <a href={content[locale].hello} {...external}>WhatsApp {site.whatsappDisplay}</a>
          </li>
          <li>
            <a href={instagramUrl} {...external}>Instagram @{site.instagram}</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
