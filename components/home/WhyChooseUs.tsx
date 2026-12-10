"use client";

import { Boxes, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { WHY_CHOOSE_US } from "@/lib/company";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const ICON_MAP = {
  quality: ShieldCheck,
  range: Boxes,
  "bulk-custom": PackageCheck,
  delivery: Truck,
} as const;

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="scroll-mt-24 bg-beige py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-caramel-tint px-3.5 py-1 text-xs font-semibold tracking-wide text-caramel-hover uppercase">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
            Dependable Sourcing for Every Assembly
          </h2>
          <p className="mt-3 text-base text-body">
            Built around straightforward communication, consistent stock
            categories, and reliable dispatch.
          </p>
        </FadeUp>

        <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICON_MAP[item.id];
            return (
              <StaggerItem key={item.id}>
                <div className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-warm transition-all duration-300 hover:-translate-y-1.5 hover:border-caramel/40 hover:shadow-warm-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-caramel-tint text-caramel transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-espresso">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}