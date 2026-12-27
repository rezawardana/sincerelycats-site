import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// /trinkets sengaja belum masuk karena halamannya belum berisi.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/cat-hotel", "/kontak"].map((path) => ({ url: new URL(path, siteUrl).href }));
}
