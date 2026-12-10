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
    default: `${COMPANY.name} | Electronic Connectors & Components Supplier in Gurugram`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.shortDescription,
  keywords: [
    "Veda Enterprises",
    "electronic connectors Gurugram",
    "terminal blocks supplier",
    "pluggable terminal blocks combicon",
    "FRC connectors",
    "berg strips pin headers",
    "D-Sub connectors",
    "relimate connectors",
    "buzzers fuses cell holder",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: COMPANY.name,
    title: `${COMPANY.name} — ${COMPANY.tagline}`,
    description: COMPANY.shortDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} — ${COMPANY.tagline}`,
    description: COMPANY.shortDescription,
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