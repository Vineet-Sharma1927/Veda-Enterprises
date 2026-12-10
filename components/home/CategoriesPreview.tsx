"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, TOTAL_PRODUCTS } from "@/data/products";
import { ProductImage } from "@/components/ui/ProductImage";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

export function CategoriesPreview() {
  return (
    <section className="bg-cream py-16 sm:py-22 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-caramel-tint px-3.5 py-1 text-xs font-semibold tracking-wide text-caramel-hover uppercase">
              Product Range
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
              Browse by Category
            </h2>
            <p className="mt-2 text-base text-body">
              Explore all {CATEGORIES.length} categories covering{" "}
              {TOTAL_PRODUCTS} electronic connectors and allied components.
            </p>
          </div>

          <Link
            href="/products"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-border bg-surface px-4.5 py-2.5 text-sm font-semibold text-espresso shadow-xs transition-all duration-200 hover:border-caramel hover:bg-caramel-tint/50"
          >
            View All {TOTAL_PRODUCTS} Products
            <ArrowRight
              className="h-4 w-4 text-caramel transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </FadeUp>

        <StaggerContainer className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((category) => (
            <StaggerItem key={category.slug}>
              <Link
                href={`/products?category=${category.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-4 shadow-warm transition-all duration-300 hover:-translate-y-1.5 hover:border-caramel/45 hover:shadow-warm-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-cream">
                  <ProductImage
                    src={category.representativeImage}
                    alt={category.name}
                    sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 24vw"
                    className="group-hover:scale-108"
                  />
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-beige px-2.5 py-0.5 text-xs font-semibold text-caramel-hover">
                      {category.count} products
                    </span>
                    <h3 className="mt-2 font-heading text-base font-semibold text-espresso transition-colors group-hover:text-caramel-hover">
                      {category.name}
                    </h3>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-caramel">
                    Explore category
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}