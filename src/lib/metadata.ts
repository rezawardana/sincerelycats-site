import type { Metadata } from "next";
import { content } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";
import { site, siteUrl } from "@/lib/site";

/** Canonical halaman ini plus pasangan bahasanya (hreflang). */
function alternates(locale: Locale, path: string) {
  return {
    canonical: localePath(locale, path),
    languages: { id: path, en: localePath("en", path), "x-default": path },
  };
}

export function layoutMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${content[locale].meta.home} | ${site.name}`, template: `%s | ${site.name}` },
    description: content[locale].description,
    openGraph: { type: "website", locale: locale === "id" ? "id_ID" : "en_US", siteName: site.name },
    twitter: { card: "summary_large_image" },
  };
}

export function pageMetadata(locale: Locale, page: "home" | "hotel" | "contact" | "trinkets"): Metadata {
  const { meta } = content[locale];
  if (page === "home") return { alternates: alternates(locale, "/") };
  if (page === "hotel")
    return { title: meta.hotelTitle, description: meta.hotelDescription, alternates: alternates(locale, "/cat-hotel") };
  if (page === "contact")
    return { title: meta.contactTitle, description: meta.contactDescription, alternates: alternates(locale, "/kontak") };
  return {
    title: "Trinkets",
    description: meta.trinketsDescription,
    alternates: alternates(locale, "/trinkets"),
    // Belum ada isi: hapus baris ini dan tambahkan ke sitemap.ts saat katalog siap.
    robots: { index: false, follow: true },
  };
}
