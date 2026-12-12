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
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}