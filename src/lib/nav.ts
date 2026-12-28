import { content } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

export function navItems(locale: Locale) {
  const { nav } = content[locale];
  return [
    { href: localePath(locale, "/"), label: nav.home },
    { href: localePath(locale, "/cat-hotel"), label: nav.hotel },
    { href: localePath(locale, "/trinkets"), label: nav.trinkets },
    { href: localePath(locale, "/kontak"), label: nav.contact },
  ];
}
