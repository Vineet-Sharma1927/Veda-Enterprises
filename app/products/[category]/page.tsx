import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  isValidCategorySlug,
} from "@/data/products";
import { CATEGORY_SEO } from "@/data/categorySeo";
import {
  COMPANY,
  WHATSAPP_TEMPLATES,
  buildWhatsAppUrl,
} from "@/lib/company";
import { SITE_URL } from "@/lib/site";
import { CategoryProductGrid } from "@/components/products/CategoryProductGrid";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";



export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.slug,
  }));
}

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;

  if (!isValidCategorySlug(category)) {
    return { title: "Category Not Found" };
  }

  const seo = CATEGORY_SEO[category];
  const canonicalPath = `/products/${category}`;

  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    keywords: seo.keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${seo.metaTitle} | ${COMPANY.name}`,
      description: seo.metaDescription,
      url: `${SITE_URL}${canonicalPath}`,
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;

  if (!isValidCategorySlug(category)) {
    notFound();
  }

  const categoryInfo = CATEGORIES.find((c) => c.slug === category)!;
  const seo = CATEGORY_SEO[category];
  const categoryProducts = PRODUCTS.filter(
    (p) => p.categorySlug === category
  );
  const otherCategories = CATEGORIES.filter((c) => c.slug !== category);

  const pageUrl = `${SITE_URL}/products/${category}`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: categoryInfo.name,
        item: pageUrl,
      },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${categoryInfo.name} — ${COMPANY.name}`,
    description: seo.metaDescription,
    url: pageUrl,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: categoryProducts.length,
      itemListElement: categoryProducts.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        image: `${SITE_URL}${item.image}`,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      {/* Category Header */}
      <section className="relative overflow-hidden bg-cream-sand pt-28 pb-12 sm:pt-32 sm:pb-16">
        <div
          aria-hidden="true"
          className="bg-warm-dots pointer-events-none absolute inset-0 opacity-60"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-body sm:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-espresso">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href="/products"
              className="transition-colors hover:text-espresso"
            >
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-espresso" aria-current="page">
              {categoryInfo.shortName}
            </span>
          </nav>

          <span className="inline-block rounded-full border border-border bg-surface/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-caramel-hover uppercase shadow-xs">
            {categoryProducts.length} Products · Gurgaon &amp; IMT Manesar
          </span>

          <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-espresso sm:text-4xl lg:text-5xl">
            {seo.h1}
          </h1>

          <p className="mt-3 max-w-3xl text-base leading-relaxed text-body sm:text-lg">
            {seo.intro}
          </p>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-espresso/80">
            {seo.localNote}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-espresso transition-colors hover:bg-beige"
            >
              <ArrowLeft className="h-4 w-4 text-caramel" aria-hidden="true" />
              All Categories
            </Link>
            <a
              href={buildWhatsAppUrl(
                `Hello Veda Enterprises, I would like to enquire about ${categoryInfo.name}. Please share availability and details.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-whatsapp px-4.5 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Enquire Category on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-cream py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CategoryProductGrid
            categoryName={categoryInfo.name}
            products={categoryProducts}
          />
        </div>
      </section>

      {/* Cross-link Other Categories for Internal SEO */}
      <section className="border-t border-border bg-beige py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-espresso">
            Explore Other Component Categories
          </h2>
          <p className="mt-1.5 text-sm text-body">
            Browse our complete electronic connector and component range
            supplied from Sector 87, New Gurgaon.
          </p>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-caramel/50 hover:shadow-warm"
              >
                <div>
                  <p className="font-heading text-sm font-semibold text-espresso group-hover:text-caramel-hover sm:text-base">
                    {cat.name}
                  </p>
                  <p className="mt-0.5 text-xs text-body">
                    {cat.count} products
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-caramel transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>

          {/* Closing Custom CTA */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-cream-sand p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-heading text-lg font-bold text-espresso sm:text-xl">
                Need specific pin counts or custom wire lengths?
              </h3>
              <p className="mt-1 text-sm text-body">
                Bulk quantities and custom wire requirements welcome—contact{" "}
                {COMPANY.name} directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-caramel px-4.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-caramel-hover"
              >
                Send Enquiry
              </Link>
              <a
                href={buildWhatsAppUrl(WHATSAPP_TEMPLATES.customRequirement)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-whatsapp px-4.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}