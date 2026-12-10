"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, PackageSearch, RotateCcw, Search, X } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  TOTAL_PRODUCTS,
  isValidCategorySlug,
  type CategorySlug,
  type Product,
} from "@/data/products";
import { WHATSAPP_TEMPLATES, buildWhatsAppUrl } from "@/lib/company";
import { ProductCard } from "@/components/products/ProductCard";
import { EnquiryModal } from "@/components/products/EnquiryModal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { FadeUp } from "@/components/ui/MotionPrimitives";

export function ProductsCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlCategoryParam = searchParams.get("category");
  const selectedCategory: CategorySlug | "all" = isValidCategorySlug(
    urlCategoryParam
  )
    ? urlCategoryParam
    : "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  function handleSelectCategory(slug: CategorySlug | "all") {
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  }


  function handleResetFilters() {
    setSearchQuery("");
    handleSelectCategory("all");
  }

  const filteredProducts = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.categorySlug === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        product.name.toLowerCase().includes(normalized) ||
        product.categoryName.toLowerCase().includes(normalized)
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryName =
    selectedCategory === "all"
      ? null
      : CATEGORIES.find((c) => c.slug === selectedCategory)?.name ?? null;

  const isFiltered = selectedCategory !== "all" || searchQuery.trim() !== "";

  return (
    <>
      {/* Sticky Category Filter Bar & Search */}
      <section
        aria-label="Filter and search products"
        className="sticky top-18 z-30 border-b border-border bg-cream/92 backdrop-blur-md"
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Box */}
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-body/70"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search connectors, XY-126, berg strips, buzzers..."
                aria-label="Search products"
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

            {/* Category Chips */}
            <div
              role="group"
              aria-label="Filter by product category"
              className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            >
              <button
                type="button"
                onClick={() => handleSelectCategory("all")}
                aria-pressed={selectedCategory === "all"}
                className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  selectedCategory === "all"
                    ? "border-caramel bg-caramel text-white shadow-xs"
                    : "border-border bg-surface text-espresso hover:border-caramel/50 hover:bg-beige"
                }`}
              >
                <span>All</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                    selectedCategory === "all"
                      ? "bg-white/20 text-white"
                      : "bg-beige text-body"
                  }`}
                >
                  {TOTAL_PRODUCTS}
                </span>
              </button>

              {CATEGORIES.map((category) => {
                const active = selectedCategory === category.slug;
                return (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => handleSelectCategory(category.slug)}
                    aria-pressed={active}
                    className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                      active
                        ? "border-caramel bg-caramel text-white shadow-xs"
                        : "border-border bg-surface text-espresso hover:border-caramel/50 hover:bg-beige"
                    }`}
                  >
                    <span>{category.shortName}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-beige text-body"
                      }`}
                    >
                      {category.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="bg-cream py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Result Count Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-body" aria-live="polite">
              Showing{" "}
              <span className="font-semibold text-espresso">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
              </span>
              {activeCategoryName && (
                <>
                  {" "}
                  in{" "}
                  <span className="font-semibold text-espresso">
                    {activeCategoryName}
                  </span>
                </>
              )}
              {searchQuery.trim() && (
                <>
                  {" "}
                  matching{" "}
                  <span className="font-semibold text-espresso">
                    &ldquo;{searchQuery.trim()}&rdquo;
                  </span>
                </>
              )}
            </p>

            {isFiltered && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-espresso transition-colors hover:bg-beige"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset filters
              </button>
            )}
          </div>

          {/* Grid or Empty State */}
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onEnquire={(item) => setActiveProduct(item)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-border bg-surface px-6 py-16 text-center shadow-warm">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-caramel-tint text-caramel">
                <PackageSearch className="h-8 w-8" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold text-espresso">
                No matching products found
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-body">
                Try clearing your search or switching categories. Looking for a
                specific pin count or custom wire length? Send us a quick
                WhatsApp message.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-caramel px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-caramel-hover"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Show All {TOTAL_PRODUCTS} Products
                </button>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_TEMPLATES.customRequirement)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Closing CTA Banner */}
      <section className="bg-beige py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <div className="relative overflow-hidden rounded-3xl border border-border bg-cream-sand px-6 py-10 shadow-warm sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-8">
              <div
                aria-hidden="true"
                className="bg-warm-dots pointer-events-none absolute inset-0 opacity-50"
              />
              <div className="relative max-w-2xl">
                <span className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-semibold tracking-wide text-caramel-hover uppercase shadow-xs">
                  Custom &amp; Bulk Requirements
                </span>
                <h2 className="mt-3 font-heading text-2xl font-bold text-espresso sm:text-3xl">
                  Can&apos;t find what you need? Contact us for custom
                  requirements
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-body sm:text-base">
                  Custom wire length, wire type, specific pin counts, and bulk
                  orders are available on request. Share your list and we will
                  confirm availability.
                </p>
              </div>

              <div className="relative mt-6 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
                <Link
                  href="/#contact"
                  className="group inline-flex min-h-12 items-center gap-2 rounded-xl bg-caramel px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-caramel-hover hover:shadow-[0_8px_22px_-6px_rgba(154,107,48,0.55)]"
                >
                  Send Enquiry Form
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_TEMPLATES.customRequirement)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Animated Enquiry Modal */}
      <EnquiryModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </>
  );
}