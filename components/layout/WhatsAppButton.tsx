"use client";

import { buildWhatsAppUrl } from "@/lib/company";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function WhatsAppButton() {
  return (
    <div className="fixed right-4 bottom-20 z-30 md:right-6 md:bottom-6">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Veda Enterprises on WhatsApp"
        className="group relative inline-flex h-13 items-center rounded-full bg-whatsapp px-3.5 text-white shadow-warm-lg transition-all duration-300 hover:bg-whatsapp-hover hover:pr-5"
      >
        {/* Subtle pulse ring */}
        <span
          aria-hidden="true"
          className="animate-wa-pulse pointer-events-none absolute inset-0 rounded-full bg-whatsapp"
        />

        <span className="relative flex items-center">
          <WhatsAppIcon className="h-6 w-6 shrink-0" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:ml-2.5 group-hover:max-w-[150px] group-hover:opacity-100">
            Chat on WhatsApp
          </span>
        </span>
      </a>
    </div>
  );
}