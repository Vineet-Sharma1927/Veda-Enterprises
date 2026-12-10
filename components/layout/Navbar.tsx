"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from "@/lib/company";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { EASE_OUT } from "@/components/ui/MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openedOnPathname, setOpenedOnPathname] = useState<string | null>(null);

  const drawerOpen = openedOnPathname === pathname;
  const closeDrawer = () => setOpenedOnPathname(null);
  const toggleDrawer = () =>
    setOpenedOnPathname((prev) => (prev === pathname ? null : pathname));

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenedOnPathname(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const headerBgClass = drawerOpen
    ? "border-b border-border bg-cream shadow-warm"
    : scrolled
      ? "border-b border-border/90 bg-cream/90 shadow-warm backdrop-blur-md"
      : "border-b border-transparent bg-transparent";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerBgClass}`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <BrandLogo />

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/products"
                  ? pathname.startsWith("/products")
                  : link.href === "/" && pathname === "/";
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`inline-flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-caramel-tint/70 text-espresso"
                        : "text-body hover:bg-beige/70 hover:text-espresso"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp with Veda Enterprises"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-whatsapp text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-whatsapp-hover hover:shadow-md"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>

            <Link
              href="/#contact"
              className="group inline-flex min-h-11 items-center gap-2 rounded-xl bg-caramel px-4.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-caramel-hover hover:shadow-[0_8px_22px_-6px_rgba(154,107,48,0.55)]"
            >
              Get a Quote
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-whatsapp text-white transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>

            <button
              type="button"
              onClick={toggleDrawer}
              aria-label={
                drawerOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-espresso transition-colors hover:bg-beige"
            >
              {drawerOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="h-[2.5px] w-full origin-left bg-caramel"
        />
      </header>

      {/* Mobile Slide-In Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeDrawer}
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-espresso/40 backdrop-blur-[2px] lg:hidden"
            />
            <motion.aside
              id="mobile-nav-drawer"
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="fixed top-18 right-0 bottom-0 z-40 flex w-[min(84vw,320px)] flex-col justify-between overflow-y-auto border-l border-border bg-cream p-5 shadow-warm-lg lg:hidden"
            >
              <ul className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/products"
                      ? pathname.startsWith("/products")
                      : link.href === "/" && pathname === "/";
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={closeDrawer}
                        className={`flex min-h-12 items-center rounded-xl px-4 text-base font-medium transition-colors ${
                          isActive
                            ? "bg-caramel-tint text-espresso"
                            : "text-espresso hover:bg-beige"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 space-y-2.5 border-t border-border pt-4 pb-8">
                <Link
                  href="/#contact"
                  onClick={closeDrawer}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-caramel px-4 text-sm font-semibold text-white transition-colors hover:bg-caramel-hover"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={COMPANY.phoneHref}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-espresso transition-colors hover:bg-beige"
                >
                  <Phone
                    className="h-4 w-4 text-caramel"
                    aria-hidden="true"
                  />
                  Call {COMPANY.phoneDisplay}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}