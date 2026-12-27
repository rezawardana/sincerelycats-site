import Image from "next/image";
import Link from "next/link";
import { WaButton } from "@/components/WaButton";
import { logo } from "@/lib/images";
import { bookingLink, nav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-cream">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold leading-none">
          <Image src={logo.navy} alt="" className="h-9 w-auto" />
          {site.name}
        </Link>
        <nav aria-label="Menu utama" className="order-3 flex w-full gap-5 text-sm font-semibold sm:order-none sm:w-auto">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap py-1 hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>
        <WaButton href={bookingLink} className="px-4 py-2 text-sm">
          Booking
        </WaButton>
      </div>
    </header>
  );
}
