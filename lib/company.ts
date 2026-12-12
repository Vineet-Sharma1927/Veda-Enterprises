const MAP_COORDS = {
  lat: 28.393590472733543, // <-- replace with your exact latitude
  lng: 76.92164834232815,  // <-- replace with your exact longitude
} as const;

export const COMPANY = {
  name: "Veda Enterprises",
  tagline: "Connecting Quality with Reliability",
  shortDescription:
    "Veda Enterprises is a Gurugram-based supplier of quality electronic connectors, terminal blocks, headers, buzzers and allied components for OEMs, manufacturers, electronics workshops and traders.",
  address:
    "Killa No. 18/02 (4-1), Vill. Kankrila, Sector 87, Near Gurugram University, Gurugram, Haryana",
  city: "Gurugram",
  state: "Haryana",
  country: "IN",
  phoneDisplay: "9667866623",
  phoneHref: "tel:+919667866623",
  whatsappNumber: "919667866623",
  whatsappBaseUrl: "https://wa.me/919667866623",
  email: "vedaenterprises.com@gmail.com",
  emailHref: "mailto:vedaenterprises.com@gmail.com",
  gstin: "06EYHPS2778J1ZP",
  copyrightYear: 2026,
  geo: MAP_COORDS,
  mapEmbedUrl: `https://maps.google.com/maps?q=${MAP_COORDS.lat},${MAP_COORDS.lng}&z=16&ie=UTF8&iwloc=&output=embed`,
  mapDirectionUrl: `https://maps.google.com/?q=${MAP_COORDS.lat},${MAP_COORDS.lng}`,

} as const;

export const WHATSAPP_TEMPLATES = {
  general:
    "Hello Veda Enterprises, I would like to enquire about your products.",
  customRequirement:
    "Hello Veda Enterprises, I have a custom requirement for electronic connectors/components. Please share details.",
  product: (productName: string, categoryName: string) =>
    `Hello Veda Enterprises, I am interested in ${productName} (${categoryName}). Please share availability and details.`,
} as const;

export function buildWhatsAppUrl(message: string = WHATSAPP_TEMPLATES.general) {
  return `${COMPANY.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(
  productName: string,
  categoryName: string
) {
  return buildWhatsAppUrl(
    WHATSAPP_TEMPLATES.product(productName, categoryName)
  );
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Why Us", href: "/#why-us" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/#contact" },
] as const;

export const WHY_CHOOSE_US = [
  {
    id: "quality",
    title: "Quality Assured Products",
    description:
      "Carefully selected components for dependable performance in your assemblies.",
  },
  {
    id: "range",
    title: "Wide Range",
    description:
      "Terminal blocks, pin headers, connectors, buzzers and more from one supplier.",
  },
  {
    id: "bulk-custom",
    title: "Bulk and Custom Orders",
    description:
      "Bulk quantities supported, with custom wire length and type on request.",
  },
  {
    id: "delivery",
    title: "Timely Delivery",
    description:
      "Prompt dispatch to help keep your production schedule on track.",
  },
] as const;

export const HOW_TO_ORDER_STEPS = [
  {
    step: "01",
    title: "Send Your Enquiry",
    description:
      "Share the products, pin counts, or custom wire requirements via our enquiry form or WhatsApp.",
  },
  {
    step: "02",
    title: "Confirmation & Quote",
    description:
      "We review your requirement, confirm product availability, and share a quotation.",
  },
  {
    step: "03",
    title: "Dispatch",
    description:
      "Once your order is confirmed, we prepare and dispatch your components.",
  },
] as const;