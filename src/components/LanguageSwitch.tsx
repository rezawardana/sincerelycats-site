"use client";

import { usePathname } from "next/navigation";
import { localePath, type Locale } from "@/lib/i18n";

const languages: { locale: Locale; label: string; name: string }[] = [
  { locale: "id", label: "ID", name: "Bahasa Indonesia" },
  { locale: "en", label: "EN", name: "English" },
];

/** Pindah bahasa tetap di halaman yang sama. */
export function LanguageSwitch({ locale }: { locale: Locale }) {
  const path = usePathname().replace(/^\/en(?=\/|$)/, "") || "/";
  return (
    <div className="flex rounded-full border border-line bg-white p-0.5 text-xs font-bold">
      {languages.map((l) => (
        <a
          key={l.locale}
          href={localePath(l.locale, path)}
          hrefLang={l.locale}
          lang={l.locale}
          aria-label={l.name}
          aria-current={l.locale === locale ? "true" : undefined}
          className={`rounded-full px-2 py-1 sm:px-2.5 ${l.locale === locale ? "bg-ink text-cream" : "hover:text-accent"}`}
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}
