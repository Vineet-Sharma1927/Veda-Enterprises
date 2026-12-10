"use client";

import { ClipboardCheck, MessageSquareMore, Truck } from "lucide-react";
import { HOW_TO_ORDER_STEPS } from "@/lib/company";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const STEP_ICONS = [MessageSquareMore, ClipboardCheck, Truck] as const;

export function HowToOrder() {
  return (
    <section className="relative overflow-hidden bg-cream-sand py-16 sm:py-22 lg:py-24">
      <div
        aria-hidden="true"
        className="bg-warm-dots pointer-events-none absolute inset-0 opacity-50"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-surface px-3.5 py-1 text-xs font-semibold tracking-wide text-caramel-hover uppercase shadow-xs">
            How to Order
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
            Simple 3-Step Enquiry Process
          </h2>
          <p className="mt-3 text-base text-body">
            Share your part list or custom wire specifications—we handle the
            rest directly with you.
          </p>
        </FadeUp>

        <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-3">
          {HOW_TO_ORDER_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            return (
              <StaggerItem key={item.step}>
                <div className="relative flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-warm transition-all duration-300 hover:-translate-y-1 hover:shadow-warm-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-caramel-tint text-caramel">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-heading text-3xl font-bold text-sand">
                      {item.step}
                    </span>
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