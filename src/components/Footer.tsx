import Image from "next/image";
import Link from "next/link";
import { logo } from "@/lib/images";
import { instagramUrl, mapsUrl, nav, site, waLink } from "@/lib/site";

const external = { target: "_blank", rel: "noopener noreferrer", className: "hover:underline" };

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <Image src={logo.white} alt="" className="h-14 w-auto" />
          <p className="mt-3 font-display text-2xl font-bold">{site.name}</p>
          <p className="text-sm text-cream/80">{site.tagline}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {nav.map((item) => (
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
            <a href={waLink("Halo Sincerely, Cats!")} {...external}>WhatsApp {site.whatsappDisplay}</a>
          </li>
          <li>
            <a href={instagramUrl} {...external}>Instagram @{site.instagram}</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
