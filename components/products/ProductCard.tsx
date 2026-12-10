"use client";

import { MouseEvent, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";
import { buildProductWhatsAppUrl } from "@/lib/company";
import { ProductImage } from "@/components/ui/ProductImage";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { EASE_OUT } from "@/components/ui/MotionPrimitives";

interface ProductCardProps {
  product: Product;
  onEnquire: (product: Product) => void;
}

export function ProductCard({ product, onEnquire }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 260,
    damping: 22,
  });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion || window.innerWidth < 1024 || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const whatsappUrl = buildProductWhatsAppUrl(
    product.name,
    product.categoryName
  );

  return (
    <motion.div
      layout="position"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-4 shadow-warm transition-shadow duration-300 hover:-translate-y-1 hover:border-caramel/45 hover:shadow-warm-lg"
      >
        {/* Rounded Image Stage */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-cream">
          <ProductImage
            src={product.image}
            alt={`${product.name} — ${product.categoryName}`}
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, (max-width: 1280px) 30vw, 23vw"
            className="group-hover:scale-108"
          />
        </div>

        {/* Details */}
        <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-beige px-2.5 py-0.5 text-[11px] font-semibold text-caramel-hover">
              {product.categoryName}
            </span>
            <h2 className="mt-2 font-heading text-base leading-snug font-semibold text-espresso">
              {product.name}
            </h2>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onEnquire(product)}
              className="group/btn inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-caramel px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:scale-[1.02] hover:bg-caramel-hover hover:shadow-[0_8px_20px_-6px_rgba(154,107,48,0.5)]"
            >
              Enquire
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${product.name} on WhatsApp`}
              title={`WhatsApp enquiry for ${product.name}`}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-whatsapp text-white shadow-xs transition-all duration-200 hover:scale-105 hover:bg-whatsapp-hover hover:shadow-md"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}