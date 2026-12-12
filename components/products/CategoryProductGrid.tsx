"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PackageSearch, RotateCcw, Search, X } from "lucide-react";
import type { Product } from "@/data/products";
import { WHATSAPP_TEMPLATES, buildWhatsAppUrl } from "@/lib/company";
import { ProductCard } from "@/components/products/ProductCard";
import { EnquiryModal } from "@/components/products/EnquiryModal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface CategoryProductGridProps {
  categoryName: string;
  products: Product[];
}

export function CategoryProductGrid({
  categoryName,
  products,
}: CategoryProductGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter((item) => item.name.toLowerCase().includes(q));
  }, [products, searchQuery]);

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-body" aria-live="polite">
          Showing{" "}
          <span className="font-semibold text-espresso">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </span>{" "}
          in <span className="font-semibold text-espresso">{categoryName}</span>
        </p>

        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-body/70"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search in ${categoryName}...`}
            aria-label={`Search products in ${categoryName}`}
            className="min-h-11 w-full rounded-xl border border-border bg-surface py-2 pr-10 pl-10 text-sm text-espresso placeholder:text-body/60 transition-all duration-200 focus:border-caramel focus:bg-white focus:shadow-[0_0_0_3px_rgba(154,107,48,0.16)] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-body hover:bg-beige hover:text-espresso"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEnquire={(item) => setActiveProduct(item)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-border bg-surface px-6 py-14 text-center shadow-warm">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-caramel-tint text-caramel">
            <PackageSearch className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-heading text-lg font-bold text-espresso">
            No matching items in {categoryName}
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-body">
            Clear your search or send us your exact part number on WhatsApp.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-caramel px-4.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-caramel-hover"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Show All {products.length}
            </button>
            <a
              href={buildWhatsAppUrl(WHATSAPP_TEMPLATES.customRequirement)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-whatsapp px-4.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      )}

      <EnquiryModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </>
  );
}