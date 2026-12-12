import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { COMPANY } from "@/lib/company";
import { SITE_URL } from "@/lib/site";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FAF6EF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.name} | Electronic Components & Connectors Supplier in Gurgaon, New Gurgaon & IMT Manesar`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Veda Enterprises is an electronic components and connectors supplier in Sector 87, New Gurgaon (Gurugram), serving Gurgaon and IMT Manesar with terminal blocks, Berg strips, FRC & D-Sub connectors, Relimate connectors, buzzers, and fuses.",
  keywords: [
    "Veda Enterprises",
    "electronic components in Gurgaon",
    "electronic components in New Gurgaon",
    "electronic connectors supplier Gurugram",
    "electronic components IMT Manesar",
    "electronic parts supplier Sector 87 Gurgaon",
    "pluggable terminal blocks combicon Gurgaon",
    "FRC connectors flat cables Gurgaon",
    "berg strips pin headers Gurgaon",
    "D-Sub connectors Gurgaon",
    "relimate 2510 connectors Gurgaon",
    "buzzers fuses cell holder Gurgaon",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: COMPANY.name,
    title: `${COMPANY.name} — Electronic Components Supplier in Gurgaon & New Gurgaon`,
    description:
      "Supplier of terminal blocks, Combicon connectors, Berg strips, FRC & D-Sub connectors, Relimate connectors, buzzers & fuses in Sector 87, New Gurgaon and IMT Manesar.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} — Electronic Components Supplier in Gurgaon`,
    description:
      "Quality electronic connectors, terminal blocks, headers, buzzers & fuses in New Gurgaon, Gurugram & IMT Manesar.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="flex min-h-screen flex-col bg-cream text-body antialiased selection:bg-caramel-tint selection:text-espresso">
        <LocalBusinessJsonLd />
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          <MobileActionBar />
        </MotionProvider>
      </body>
    </html>
  );
}