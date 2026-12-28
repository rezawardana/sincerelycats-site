import Image from "next/image";
import Link from "next/link";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { WaButton } from "@/components/WaButton";
import { logo } from "@/lib/images";
import { content } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";
import { navItems } from "@/lib/nav";
import { site } from "@/lib/site";

export function Header({ locale }: { locale: Locale }) {
  const c = content[locale];
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-cream">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-2 px-4 py-3 sm:gap-x-6">
        <Link href={localePath(locale, "/")} className="flex items-center gap-2 whitespace-nowrap font-display text-base font-bold leading-none sm:text-xl">
          <Image src={logo.navy} alt="" className="h-7 w-auto sm:h-9" />
          {site.name}
        </Link>
        <nav aria-label={c.menu} className="order-3 flex w-full gap-5 text-sm font-semibold sm:order-none sm:w-auto">
          {navItems(locale).map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap py-1 hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <LanguageSwitch locale={locale} />
          <WaButton href={c.booking} className="px-3 py-2 text-sm sm:px-4">
            Booking
          </WaButton>
        </div>
      </div>
    </header>
  );
}
