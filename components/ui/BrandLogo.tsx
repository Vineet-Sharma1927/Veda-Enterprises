import Image from "next/image";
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
      className={`group inline-flex flex-col items-start rounded-lg focus-visible:outline-2 focus-visible:outline-caramel ${className}`}
      aria-label={`${COMPANY.name} — Home`}
    >
      <span className="relative -ml-3 block h-13 w-36 overflow-hidden sm:-ml-4 sm:h-16 sm:w-44">
        <Image
          src="/logo.png"
          alt={COMPANY.name}
          fill
          priority
          sizes="(max-width: 640px) 144px, 176px"
          className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </span>
      {showTagline && (
        <span className="mt-1 text-xs font-medium text-espresso/80">
          {COMPANY.tagline}
        </span>
      )}
    </Link>
  );
}