"use client";

import Link from "next/link";
import { MessageSquareText, Phone } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/lib/company";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-3 divide-x divide-border">
        <a
          href={COMPANY.phoneHref}
          className="flex min-h-14 flex-col items-center justify-center gap-1 px-2 py-2 text-xs font-semibold text-espresso active:bg-beige"
        >
          <Phone className="h-4 w-4 text-caramel" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 flex-col items-center justify-center gap-1 bg-whatsapp px-2 py-2 text-xs font-semibold text-white active:bg-whatsapp-hover"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/#contact"
          className="flex min-h-14 flex-col items-center justify-center gap-1 bg-caramel px-2 py-2 text-xs font-semibold text-white active:bg-caramel-hover"
        >
          <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          <span>Enquire</span>
        </Link>
      </div>
    </nav>
  );
}