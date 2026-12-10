"use client";

import Image from "next/image";
import { useState } from "react";
import { Cpu } from "lucide-react";

interface ProductImageProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function ProductImage({
  src,
  alt,
  sizes = "(max-width: 640px) 85vw, (max-width: 1024px) 42vw, 24vw",
  priority = false,
  className = "",
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-beige/80 px-4 text-center text-body/70"
      >
        <Cpu className="h-8 w-8 text-caramel/60" aria-hidden="true" />
        <span className="text-xs font-medium text-body/80">
          Product Image
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      onError={() => setHasError(true)}
      className={`object-contain p-3 transition-transform duration-500 ease-out ${className}`}
    />
  );
}