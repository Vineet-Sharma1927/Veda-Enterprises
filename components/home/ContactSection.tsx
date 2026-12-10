"use client";

import { ExternalLink, FileText, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";
import { ContactForm } from "@/components/ui/ContactForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { FadeUp } from "@/components/ui/MotionPrimitives";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-cream py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl">
          <span className="inline-block rounded-full bg-caramel-tint px-3.5 py-1 text-xs font-semibold tracking-wide text-caramel-hover uppercase">
            Get in Touch
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
            Request Availability or a Quote
          </h2>
          <p className="mt-3 text-base text-body">
            Call, message on WhatsApp, or send your product list using the form
            below. Bulk orders and custom wire requirements welcome.
          </p>
        </FadeUp>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Details + Map */}
          <FadeUp className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-warm">
              <h3 className="font-heading text-lg font-semibold text-espresso">
                {COMPANY.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-caramel-hover">
                {COMPANY.tagline}
              </p>

              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-caramel-tint text-caramel">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-espresso uppercase">
                      Address
                    </p>
                    <p className="mt-0.5 leading-relaxed text-body">
                      {COMPANY.address}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-caramel-tint text-caramel">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-espresso uppercase">
                      Mobile / WhatsApp
                    </p>
                    <a
                      href={COMPANY.phoneHref}
                      className="mt-0.5 inline-block font-semibold text-espresso underline-offset-4 hover:text-caramel hover:underline"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-caramel-tint text-caramel">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-espresso uppercase">
                      Email
                    </p>
                    <a
                      href={COMPANY.emailHref}
                      className="mt-0.5 inline-block break-all font-semibold text-espresso underline-offset-4 hover:text-caramel hover:underline"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-caramel-tint text-caramel">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-espresso uppercase">
                      GSTIN
                    </p>
                    <p className="mt-0.5 font-semibold text-espresso">
                      {COMPANY.gstin}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border pt-5">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href={COMPANY.mapDirectionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-cream px-4 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-beige"
                >
                  Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Lazy-loaded Google Map */}
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-warm">
              <iframe
                title={`${COMPANY.name} Location Map — Sector 87, Gurugram`}
                src={COMPANY.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
            </div>
          </FadeUp>

          {/* Right: Contact Form */}
          <FadeUp delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-warm sm:p-8">
              <h3 className="font-heading text-xl font-bold text-espresso">
                Send an Enquiry
              </h3>
              <p className="mt-1 mb-6 text-sm text-body">
                Fill in your details and product requirements below.
              </p>
              <ContactForm />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}