"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";
import { ProductImage } from "@/components/ui/ProductImage";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { EASE_OUT } from "@/components/ui/MotionPrimitives";

const HERO_PRODUCTS = [
  {
    name: "XY 2500 Female R/A 5.08mm",
    category: "Pluggable Terminal Blocks",
    image:
      "/products/1_Pluggable_Terminal_Blocks/03_XY_2500_Female_RA_5.08mm.png",
    offsetClass: "translate-y-0",
    floatDuration: 5.4,
    floatDelay: 0,
  },
  {
    name: "Berg Strips 1x40 ST 2.54mm",
    category: "Berg Strips & Jumper",
    image: "/products/4_Berg_Strips_Jumper/01_Berg_Strips_1x40_ST_2.54mm.png",
    offsetClass: "sm:translate-y-6",
    floatDuration: 6.2,
    floatDelay: 0.4,
  },
  {
    name: "D Sub 9 Pin - 78 Pin",
    category: "D Sub Connectors",
    image: "/products/5_D_Sub_Dust_Covers/01_D_Sub_9Pin-78Pin.png",
    offsetClass: "translate-y-0",
    floatDuration: 5.8,
    floatDelay: 0.8,
  },
  {
    name: "B-10 Buzzer",
    category: "Buzzers, Fuses & Cell Holder",
    image: "/products/7_Buzzers_Fuses_Cell_Holder/01_B-10_Buzzer.png",
    offsetClass: "sm:translate-y-6",
    floatDuration: 6.6,
    floatDelay: 0.2,
  },
] as const;

const HEADLINE_LINES = [
  "Quality Electronic Connectors",
  "& Components,",
  "Delivered Reliably",
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-cream-sand pt-26 pb-16 sm:pt-30 sm:pb-22 lg:pt-34 lg:pb-26">
      {/* Subtle dotted texture */}
      <div
        aria-hidden="true"
        className="bg-warm-dots pointer-events-none absolute inset-0 opacity-65"
      />

      {/* Slowly drifting warm gradient blobs */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 26, -14, 0], y: [0, -18, 16, 0] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-caramel-tint/70 blur-3xl sm:h-[420px] sm:w-[420px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -24, 18, 0], y: [0, 20, -16, 0] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-0 -bottom-28 h-80 w-80 rounded-full bg-sand/75 blur-3xl sm:h-[460px] sm:w-[460px]"
      />

      {/* Self-drawing SVG circuit-line pattern in light sand */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 620"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full text-caramel/20"
      >
        <motion.path
          d="M-20 140 H210 L260 190 H470 L515 145 H690"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: EASE_OUT }}
        />
        <motion.path
          d="M1220 470 H940 L885 415 H670 L620 465 H430"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.2, ease: EASE_OUT }}
        />
        <motion.path
          d="M160 540 V410 L215 355 H360"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, delay: 0.35, ease: EASE_OUT }}
        />
        <circle cx="690" cy="145" r="4.5" fill="currentColor" />
        <circle cx="430" cy="465" r="4.5" fill="currentColor" />
        <circle cx="360" cy="355" r="4.5" fill="currentColor" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-caramel-hover shadow-xs"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-caramel"
              />
              {COMPANY.tagline}
            </motion.div>

            <h1 className="mt-5 font-heading text-3xl leading-[1.14] font-bold tracking-tight text-espresso sm:text-5xl lg:text-[3.25rem]">
              {HEADLINE_LINES.map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${idx === 2 ? "text-caramel" : ""}`}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: "100%" }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 + idx * 0.11,
                      ease: EASE_OUT,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: EASE_OUT }}
              className="mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg"
            >
              Gurugram-based supplier of pluggable terminal blocks, pin headers,
              FRC &amp; D-Sub connectors, buzzers, fuses, and allied components
              for OEMs, manufacturers, workshops, and traders.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.46, ease: EASE_OUT }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/products"
                className="group inline-flex min-h-12 items-center gap-2 rounded-xl bg-caramel px-6 py-3 text-sm font-semibold text-white shadow-warm transition-all duration-200 hover:scale-[1.02] hover:bg-caramel-hover hover:shadow-[0_12px_26px_-8px_rgba(154,107,48,0.55)] sm:text-base"
              >
                View Products
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-warm transition-all duration-200 hover:scale-[1.02] hover:bg-whatsapp-hover hover:shadow-warm-lg sm:text-base"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Right Floating Product Showcase */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {HERO_PRODUCTS.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 24 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.2 + idx * 0.1,
                    ease: EASE_OUT,
                  }}
                  className={item.offsetClass}
                >
                  <motion.div
                    animate={
                      prefersReducedMotion ? undefined : { y: [0, -8, 0] }
                    }
                    transition={{
                      duration: item.floatDuration,
                      delay: item.floatDelay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="group overflow-hidden rounded-2xl border border-border bg-surface p-3 shadow-warm transition-shadow duration-300 hover:shadow-warm-lg"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-cream">
                      <ProductImage
                        src={item.image}
                        alt={`${item.name} — ${item.category}`}
                        priority={idx < 2}
                        sizes="(max-width: 640px) 44vw, (max-width: 1024px) 42vw, 20vw"
                        className="group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2.5 truncate font-heading text-xs font-semibold text-espresso sm:text-sm">
                      {item.name}
                    </p>
                    <p className="truncate text-[11px] text-body">
                      {item.category}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}