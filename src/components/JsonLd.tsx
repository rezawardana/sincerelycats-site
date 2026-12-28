import { img, logo } from "@/lib/images";
import { addOnPrices, content, rateKeys, rupiah } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";
import { geo, instagramUrl, mapsUrl, prices, site, siteUrl } from "@/lib/site";

const abs = (path: string) => new URL(path, siteUrl).href;

const offer = (name: string, price: number) => ({
  "@type": "Offer",
  name,
  price,
  priceCurrency: "IDR",
});

const data = (locale: Locale) => {
  const c = content[locale];
  return {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": abs("/#business"),
  name: site.name,
  description: c.description,
  url: abs(localePath(locale, "/")),
  telephone: `+${site.whatsapp}`,
  image: abs(img.storefront.src),
  logo: abs(logo.navy.src),
  priceRange: `${rupiah(locale, prices.weekday)} - ${rupiah(locale, prices.peak)} ${c.perNight}`,
  currenciesAccepted: "IDR",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Nusa Jaya No. 207B",
    addressLocality: "Tangerang Selatan",
    addressRegion: "Banten",
    postalCode: "15225",
    addressCountry: "ID",
  },
  hasMap: mapsUrl,
  geo: { "@type": "GeoCoordinates", ...geo },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: site.hours.opens.replace(".", ":"),
    closes: site.hours.closes.replace(".", ":"),
  },
  sameAs: [instagramUrl],
  makesOffer: [
    ...rateKeys.map((key) => offer(`Cat Hotel ${c.rateNames[key].name}, ${c.perNight}`, prices[key])),
    ...c.hotel.addOns.map((a, i) => offer(a.name, addOnPrices[i])),
  ],
  };
};

/** Data bisnis terstruktur supaya Google mengenali nama, alamat, dan harga. */
export function JsonLd({ locale }: { locale: Locale }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data(locale)).replace(/</g, "\\u003c") }}
    />
  );
}
