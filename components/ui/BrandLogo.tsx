import Link from "next/link";
import { COMPANY } from "@/lib/company";

interface BrandLogoProps {
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-caramel ${className}`}
      aria-label={`${COMPANY.name} — Home`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-caramel/25 bg-caramel-tint/70 text-caramel transition-transform duration-300 group-hover:scale-105">
        {/* Minimal electronic connector-pin icon */}
        <svg
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="h-6 w-6"
        >
          <rect
            x="4"
            y="6"
            width="20"
            height="11"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="9.5" cy="11.5" r="1.5" fill="currentColor" />
          <circle cx="14" cy="11.5" r="1.5" fill="currentColor" />
          <circle cx="18.5" cy="11.5" r="1.5" fill="currentColor" />
          <path
            d="M9.5 17v5M14 17v5M18.5 17v5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-heading text-base font-bold tracking-tight text-espresso sm:text-lg">
          {COMPANY.name}
        </span>
        {showTagline && (
          <span className="text-xs font-medium text-body">
            {COMPANY.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}