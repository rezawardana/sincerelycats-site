import { img, logo } from "@/lib/images";
import { addOns, geo, instagramUrl, mapsUrl, rates, site, siteUrl } from "@/lib/site";

const rupiah = (price: string) => Number(price.replace(/\D/g, ""));
const abs = (path: string) => new URL(path, siteUrl).href;

const offer = (name: string, price: string) => ({
  "@type": "Offer",
  name,
  price: rupiah(price),
  priceCurrency: "IDR",
});

const data = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": abs("/#business"),
  name: site.name,
  description: site.description,
  url: abs("/"),
  telephone: `+${site.whatsapp}`,
  image: abs(img.storefront.src),
  logo: abs(logo.navy.src),
  priceRange: `${rates[0].price} - ${rates[rates.length - 1].price} per malam`,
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
    ...rates.map((r) => offer(`Cat Hotel ${r.name}, per malam`, r.price)),
    ...addOns.map((a) => offer(a.name, a.price)),
  ],
};

/** Data bisnis terstruktur supaya Google mengenali nama, alamat, dan harga. */
export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
