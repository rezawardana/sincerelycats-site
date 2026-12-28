export type Locale = "id" | "en";

/** Alamat halaman sesuai bahasa: Indonesia di "/", Inggris di "/en". */
export function localePath(locale: Locale, path: string) {
  if (locale === "id") return path;
  return path === "/" ? "/en" : `/en${path}`;
}
