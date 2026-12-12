import type { Metadata } from "next";
import { COMPANY } from "@/lib/company";
import { Hero } from "@/components/home/Hero";
import { CategoryMarquee } from "@/components/home/CategoryMarquee";
import { StatsStrip } from "@/components/home/StatsStrip";
import { AboutSection } from "@/components/home/AboutSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { CategoriesPreview } from "@/components/home/CategoriesPreview";
import { HowToOrder } from "@/components/home/HowToOrder";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: `${COMPANY.name} | Electronic Components & Connectors Supplier in Gurgaon & New Gurgaon`,
  description:
    "Veda Enterprises supplies quality electronic connectors, pluggable terminal blocks, Berg strips, FRC & D-Sub connectors, Relimate connectors, buzzers, and fuses from Sector 87, New Gurgaon across Gurgaon and IMT Manesar.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryMarquee />
      <StatsStrip />
      <AboutSection />
      <WhyChooseUs />
      <CategoriesPreview />
      <HowToOrder />
      <ContactSection />
    </>
  );
}