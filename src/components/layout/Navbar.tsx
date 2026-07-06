"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import clsx from "clsx";
import { useStore } from "@/lib/store";
import { categories } from "@/data";

const NAV = [
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "The Watch", href: "/watches" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<"women" | "men" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, wishlist, hydrated } = useStore();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMega(null);
  }, [pathname]);

  const dark = scrolled || mega !== null || mobileOpen;

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-[100] transition-all duration-500",
        dark ? "bg-cream/95 backdrop-blur-md shadow-[0_1px_0_var(--line)]" : "bg-transparent"
      )}
      onMouseLeave={() => setMega(null)}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10 md:py-5">
        <nav className="hidden flex-1 items-center gap-8 md:flex">
          {NAV.slice(0, 3).map((item) => (
            <div
              key={item.href}
              onMouseEnter={() =>
                setMega(
                  item.label === "Women" ? "women" : item.label === "Men" ? "men" : null
                )
              }
            >
              <Link href={item.href} className="link-line eyebrow">
                {item.label}
              </Link>
            </div>
          ))}
        </nav>

        <button
          className="md:hidden"
          aria-label="Menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link
          href="/"
          className="display absolute left-1/2 -translate-x-1/2 text-2xl tracking-[0.25em] md:text-3xl"
        >
          AURELLE
        </Link>

        <div className="flex flex-1 items-center justify-end gap-5 md:gap-7">
          <Link href="/search" aria-label="Search" className="hover:text-bronze transition-colors">
            <Search size={19} strokeWidth={1.5} />
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" className="relative hover:text-bronze transition-colors">
            <Heart size={19} strokeWidth={1.5} />
            {hydrated && wishlist.length > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-bronze text-[9px] text-cream">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link href="/cart" aria-label="Cart" className="relative hover:text-bronze transition-colors">
            <ShoppingBag size={19} strokeWidth={1.5} />
            {hydrated && cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-bronze text-[9px] text-cream">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mega menu */}
      <AnimatePresence>
        {mega && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="hidden border-t border-line bg-cream/95 backdrop-blur-md md:block"
          >
            <div className="mx-auto grid max-w-[1600px] grid-cols-4 gap-10 px-10 py-10">
              <div>
                <p className="eyebrow text-ink/40">
                  {mega === "women" ? "Women" : "Men"}
                </p>
                <p className="display mt-3 text-3xl italic text-bronze">
                  {mega === "women" ? "Softness, structured." : "Utility, refined."}
                </p>
              </div>
              {categories
                .filter((c) => c.collection === mega)
                .map((c) => (
                  <Link
                    key={c.slug}
                    href={c.slug === "watches" ? "/watches" : `/shop/${c.slug}`}
                    className="group"
                  >
                    <div className="overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.hero}
                        alt={c.name}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <p className="eyebrow mt-4 group-hover:text-bronze transition-colors">
                      {c.name}
                    </p>
                    <p className="mt-1 text-sm text-ink/50">{c.tagline}</p>
                  </Link>
                ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line bg-cream md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-6">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link href={item.href} className="display block py-3 text-3xl">
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
