"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { ProductImage } from "@/components/ui/ProductImage";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

const COLLAGE_ITEMS = [
  {
    name: "Double Decker 127",
    image: "/products/1_Pluggable_Terminal_Blocks/01_Double_Decker_127.png",
  },
  {
    name: "XY-126 Terminal Block",
    image: "/products/2_Terminal_Blocks/01_XY-126.png",
  },
  {
    name: "FRC Box Header R/A",
    image:
      "/products/3_FRC_Connector_Flat_Cables/05_FRC_Box_Header_RA_10Pin-64Pin.png",
  },
  {
    name: "Relimate Connector 2510",
    image: "/products/6_Relimate_CPU_RJ/03_Relimate_Connector_2510.png",
  },
] as const;

const HIGHLIGHTS = [
  "Serving OEMs, manufacturers, electronics workshops, and traders",
  "Terminal blocks, headers, FRC, D-Sub, Relimate, buzzers & fuses from one supplier",
  "Custom wire length and wire type available on request",
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 bg-cream py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Collage */}
          <StaggerContainer className="grid grid-cols-2 gap-4 sm:gap-5 lg:col-span-6">
            {COLLAGE_ITEMS.map((item, idx) => (
              <StaggerItem
                key={item.name}
                className={idx % 2 === 1 ? "sm:translate-y-5" : ""}
              >
                <div className="group overflow-hidden rounded-2xl border border-border bg-surface p-3 shadow-warm transition-all duration-300 hover:-translate-y-1 hover:shadow-warm-lg">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-cream">
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      sizes="(max-width: 640px) 44vw, (max-width: 1024px) 42vw, 22vw"
                      className="group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2.5 truncate text-center text-xs font-semibold text-espresso sm:text-sm">
                    {item.name}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Narrative */}
          <FadeUp className="lg:col-span-6 lg:pl-4">
            <span className="inline-block rounded-full bg-caramel-tint px-3.5 py-1 text-xs font-semibold tracking-wide text-caramel-hover uppercase">
              About Us
            </span>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
              Your Component Supply Partner in Gurugram
            </h2>
            <p className="mt-3 text-base leading-relaxed text-body">
              Located in Sector 87, New Gurgaon (near Gurugram University), we supply
              standard PCB connectors and custom wire assemblies to manufacturers,
              workshops, and traders across Gurgaon, New Gurgaon, and IMT Manesar.
            </p>
            <p className="mt-3 text-base leading-relaxed text-body">
              Whether you are sourcing standard PCB connectors for regular
              production runs or require custom wire assemblies, share your
              requirement with us and we will get back to you promptly.
            </p>

            <ul className="mt-6 space-y-3">
              {HIGHLIGHTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-espresso"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-caramel"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="group inline-flex min-h-11 items-center gap-2 rounded-xl bg-caramel px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-caramel-hover hover:shadow-[0_8px_22px_-6px_rgba(154,107,48,0.55)]"
              >
                Explore Full Catalog
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex min-h-11 items-center rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-beige"
              >
                Contact Our Team
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}