import Link from "next/link";
import { CATEGORIES } from "@/data/products";

export function CategoryMarquee() {
  const repeated = [...CATEGORIES, ...CATEGORIES];

  return (
    <div
      aria-label="Product categories"
      className="overflow-hidden border-y border-border bg-surface py-3.5"
    >
      <div className="animate-marquee items-center gap-4">
        {repeated.map((cat, idx) => (
          <Link
            key={`${cat.slug}-${idx}`}
            href={`/products?category=${cat.slug}`}
            className="inline-flex shrink-0 items-center gap-3 rounded-full border border-border bg-cream px-4 py-1.5 text-xs font-semibold text-espresso transition-colors hover:border-caramel hover:bg-caramel-tint/70 sm:text-sm"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-caramel"
            />
            <span>{cat.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}