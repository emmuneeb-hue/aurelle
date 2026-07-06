"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Heart, Star } from "lucide-react";
import clsx from "clsx";
import type { Product } from "@/types";
import { formatPrice, getProduct } from "@/data";
import { useStore } from "@/lib/store";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FadeUp, ImageReveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";

const RECENT_KEY = "aurelle-recent";

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-line">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="eyebrow">{title}</span>
        <ChevronDown size={15} className={clsx("transition-transform duration-300", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-sm leading-relaxed text-ink/60">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ProductView({ product, related }: { product: Product; related: Product[] }) {
  const { addToCart, toggleWishlist, inWishlist } = useStore();
  const [color, setColor] = useState(product.colors[0].name);
  const [added, setAdded] = useState(false);
  const [recent, setRecent] = useState<Product[]>([]);
  const wished = inWishlist(product.slug);

  // recently viewed
  useEffect(() => {
    try {
      const list: string[] = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
      setRecent(
        list
          .filter((s) => s !== product.slug)
          .map(getProduct)
          .filter((p): p is Product => !!p)
          .slice(0, 3)
      );
      const next = [product.slug, ...list.filter((s) => s !== product.slug)].slice(0, 8);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable
    }
  }, [product.slug]);

  const handleAdd = () => {
    addToCart(product.slug, color);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="pt-24 md:pt-32">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-10">
        {/* Gallery */}
        <div className="space-y-6 md:col-span-7">
          <ImageReveal src={product.images[0]} alt={product.name} className="aspect-[3/4]" />
          <div className="grid grid-cols-2 gap-6">
            <ImageReveal src={product.images[1]} alt={`${product.name} — detail`} className="aspect-[3/4]" />
            <div className="flex items-center justify-center bg-[#ece7de] p-10">
              <p className="display text-center text-2xl italic leading-snug text-ink/70">
                “{product.craftsmanship.split(".")[0]}.”
              </p>
            </div>
          </div>
        </div>

        {/* Sticky purchase panel */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <FadeUp>
              <p className="eyebrow text-bronze">
                {product.collection === "women" ? "Women" : "Men"} — {product.category.replace("-", " ")}
              </p>
              <h1 className="display mt-3 text-4xl md:text-5xl">{product.name}</h1>
              <div className="mt-3 flex items-center gap-2 text-xs text-ink/50">
                <Star size={13} className="fill-bronze text-bronze" />
                {product.rating} · {product.reviews} reviews
              </div>
              <p className="mt-6 text-2xl">{formatPrice(product.price)}</p>
              <p className="mt-6 leading-relaxed text-ink/65">{product.description}</p>

              <div className="mt-8">
                <p className="eyebrow text-ink/40">
                  Colour — <span className="text-ink">{color}</span>
                </p>
                <div className="mt-3 flex gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      title={c.name}
                      onClick={() => setColor(c.name)}
                      className={clsx(
                        "flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all",
                        color === c.name ? "border-bronze scale-105" : "border-ink/10 hover:border-ink/30"
                      )}
                      style={{ backgroundColor: c.hex }}
                    >
                      {color === c.name && <Check size={13} className="text-cream mix-blend-difference" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex gap-3">
                <MagneticButton className="flex-1" onClick={handleAdd}>
                  {added ? (<><Check size={14} /> Added to Bag</>) : "Add to Bag"}
                </MagneticButton>
                <button
                  aria-label="Toggle wishlist"
                  onClick={() => toggleWishlist(product.slug)}
                  className={clsx(
                    "flex w-14 items-center justify-center border transition-colors",
                    wished
                      ? "border-bronze bg-bronze text-cream"
                      : "border-ink/20 hover:border-bronze hover:text-bronze"
                  )}
                >
                  <Heart size={17} fill={wished ? "currentColor" : "none"} />
                </button>
              </div>

              <div className="mt-12">
                <Accordion title="Materials">
                  <ul className="space-y-2">
                    {product.materials.map((m) => (
                      <li key={m} className="flex items-center gap-3">
                        <span className="h-1 w-1 rounded-full bg-bronze" /> {m}
                      </li>
                    ))}
                  </ul>
                </Accordion>
                <Accordion title="Craftsmanship">{product.craftsmanship}</Accordion>
                <Accordion title="Shipping & Lifetime Repairs">
                  Complimentary insured shipping worldwide. Every AURELLE piece
                  carries a lifetime repair guarantee — send it back, we restore
                  it, for as long as you own it.
                </Accordion>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-36">
        <FadeUp>
          <p className="eyebrow text-bronze">Complete the Look</p>
          <h2 className="display mt-4 text-4xl md:text-5xl">You may also admire</h2>
        </FadeUp>
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-8">
          {related.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Recently viewed */}
      {recent.length > 0 && (
        <section className="border-t border-line bg-[#f0ece4] py-24">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <p className="eyebrow text-ink/40">Recently Viewed</p>
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-8">
              {recent.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
