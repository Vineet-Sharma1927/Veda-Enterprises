import { CATEGORIES } from "@/data/products";
import { COMPANY } from "@/lib/company";
import { SITE_URL } from "@/lib/site";

export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.name,
    description: COMPANY.shortDescription,
    slogan: COMPANY.tagline,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/logo.png`,
    telephone: `+91${COMPANY.phoneDisplay}`,
    email: COMPANY.email,
    taxID: COMPANY.gstin,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Killa No. 18/02 (4-1), Vill. Kankrila, Sector 87, Near Gurugram University",
      addressLocality: COMPANY.city,
      addressRegion: COMPANY.state,
      addressCountry: COMPANY.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: COMPANY.geo.lat,
      longitude: COMPANY.geo.lng,
    },
    areaServed: [
      { "@type": "City", name: "Gurgaon" },
      { "@type": "City", name: "Gurugram" },
      { "@type": "Place", name: "New Gurgaon" },
      { "@type": "Place", name: "Sector 87, Gurugram" },
      { "@type": "Place", name: "IMT Manesar" },
      { "@type": "Place", name: "Udyog Vihar, Gurgaon" },
      { "@type": "State", name: "Haryana" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Electronic Connectors & Components Catalog",
      itemListElement: CATEGORIES.map((cat) => ({
        "@type": "OfferCatalog",
        name: cat.name,
        url: `${SITE_URL}/products/${cat.slug}`,
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}