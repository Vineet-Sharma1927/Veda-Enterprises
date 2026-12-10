import Link from "next/link";
import { FileText, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from "@/lib/company";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Footer() {
  return (
    <footer className="border-t border-border bg-footer text-espresso">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 md:pb-10 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-5">
            <BrandLogo showTagline />
            <p className="max-w-md text-sm leading-relaxed text-espresso/85">
              {COMPANY.shortDescription}
            </p>
            <div className="pt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-whatsapp px-4.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-semibold tracking-wide text-espresso uppercase">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-sm font-medium text-espresso/85 transition-colors hover:text-caramel-hover"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <h2 className="font-heading text-sm font-semibold tracking-wide text-espresso uppercase">
              Contact Details
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-espresso/90">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-caramel-hover"
                  aria-hidden="true"
                />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-caramel-hover"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY.phoneHref}
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-caramel-hover"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY.emailHref}
                  className="break-all font-medium underline-offset-4 hover:underline"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FileText
                  className="h-4 w-4 shrink-0 text-caramel-hover"
                  aria-hidden="true"
                />
                <span>
                  <span className="font-semibold">GSTIN:</span> {COMPANY.gstin}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-espresso/15 pt-6 text-xs text-espresso/80 sm:flex-row">
          <p>
            © {COMPANY.copyrightYear} {COMPANY.name}. All rights reserved.
          </p>
          <p>{COMPANY.tagline}</p>
        </div>
      </div>
    </footer>
  );
}