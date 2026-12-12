import { Suspense } from "react";
import type { Metadata } from "next";
import { COMPANY } from "@/lib/company";
import { TOTAL_CATEGORIES, TOTAL_PRODUCTS } from "@/data/products";
import { ProductsCatalog } from "@/components/products/ProductsCatalog";

export const metadata: Metadata = {
  title: "Electronic Components Catalog — Gurgaon, New Gurgaon & IMT Manesar",
  description: `Browse ${TOTAL_PRODUCTS} electronic connectors and components across ${TOTAL_CATEGORIES} categories from ${COMPANY.name} in Sector 87, New Gurgaon (Gurugram) — serving Gurgaon and IMT Manesar.`,
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: `Electronic Components Catalog | ${COMPANY.name} Gurgaon`,
    description: `Explore ${TOTAL_PRODUCTS} connectors, terminal blocks, pin headers, cables, buzzers and fuses supplied in Gurgaon, New Gurgaon & IMT Manesar by ${COMPANY.name}.`,
  },
};

function CatalogFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="h-76 animate-pulse rounded-2xl border border-border bg-surface p-4"
          >
            <div className="aspect-[4/3] w-full rounded-xl bg-beige/70" />
            <div className="mt-4 h-4 w-2/3 rounded bg-beige" />
            <div className="mt-2 h-5 w-4/5 rounded bg-beige/80" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <>
      {/* Cream-to-Sand Page Header */}
      <section className="relative overflow-hidden bg-cream-sand pt-28 pb-12 sm:pt-32 sm:pb-16">
        <div
          aria-hidden="true"
          className="bg-warm-dots pointer-events-none absolute inset-0 opacity-60"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-border bg-surface/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-caramel-hover uppercase shadow-xs">
            Complete Product Catalog
          </span>
          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-espresso sm:text-4xl lg:text-5xl">
            Our Products
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
            {TOTAL_PRODUCTS} electronic connectors and allied components across{" "}
            {TOTAL_CATEGORIES} categories. Filter by category or search directly
            to enquire via form or WhatsApp.
          </p>
        </div>
      </section>

      <Suspense fallback={<CatalogFallback />}>
        <ProductsCatalog />
      </Suspense>
    </>
  );
}