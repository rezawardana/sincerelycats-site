import type { MetadataRoute } from "next";
import { localePath } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

// /trinkets sengaja belum masuk karena halamannya belum berisi.
export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (path: string) => new URL(path, siteUrl).href;
  return ["/", "/cat-hotel", "/kontak"].flatMap((path) => {
    const languages = { id: abs(path), en: abs(localePath("en", path)) };
    return [languages.id, languages.en].map((url) => ({ url, alternates: { languages } }));
  });
}
