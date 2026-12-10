"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Boxes, Cable, Layers, PackageCheck } from "lucide-react";
import { TOTAL_CATEGORIES, TOTAL_PRODUCTS } from "@/data/products";
import { FadeUp } from "@/components/ui/MotionPrimitives";

function CountUpNumber({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    const duration = 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, prefersReducedMotion]);

  return <span ref={ref}>{prefersReducedMotion ? target : value}</span>;
}

export function StatsStrip() {
  return (
    <section aria-label="Catalog highlights" className="bg-beige py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-warm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-caramel-tint text-caramel">
                <Layers className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-espresso sm:text-3xl">
                  <CountUpNumber target={TOTAL_CATEGORIES} />
                </p>
                <p className="text-sm font-medium text-body">
                  Product Categories
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-warm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-caramel-tint text-caramel">
                <Boxes className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-espresso sm:text-3xl">
                  <CountUpNumber target={TOTAL_PRODUCTS} />
                </p>
                <p className="text-sm font-medium text-body">
                  Catalog Products
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-warm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-caramel-tint text-caramel">
                <Cable className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-base font-bold text-espresso">
                  Custom Wire Lengths
                </p>
                <p className="text-sm text-body">
                  Custom wire lengths on request
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-warm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-caramel-tint text-caramel">
                <PackageCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-base font-bold text-espresso">
                  Bulk Supply Ready
                </p>
                <p className="text-sm text-body">Bulk orders welcome</p>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}