"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Star, X } from "lucide-react";
import clsx from "clsx";
import type { Product } from "@/types";
import { formatPrice } from "@/data";
import { useStore } from "@/lib/store";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function QuickView({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const { addToCart } = useStore();
  const [color, setColor] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-center justify-center p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
            className="relative grid w-full max-w-3xl overflow-hidden bg-cream md:grid-cols-2"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-cream/80 backdrop-blur hover:bg-bronze hover:text-cream transition-colors"
            >
              <X size={16} />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.images[0]}
              alt={product.name}
              className="hidden aspect-[3/4] h-full w-full object-cover md:block"
            />
            <div className="flex flex-col justify-center p-8 md:p-10">
              <p className="eyebrow text-bronze">Quick View</p>
              <h3 className="display mt-3 text-3xl">{product.name}</h3>
              <div className="mt-2 flex items-center gap-2 text-xs text-ink/50">
                <Star size={12} className="fill-bronze text-bronze" />
                {product.rating} · {product.reviews} reviews
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/65">{product.description}</p>
              <p className="mt-5 text-lg">{formatPrice(product.price)}</p>

              <div className="mt-5">
                <p className="eyebrow text-ink/40">Colour</p>
                <div className="mt-3 flex gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      title={c.name}
                      onClick={() => setColor(c.name)}
                      className={clsx(
                        "h-7 w-7 rounded-full border-2 transition-all",
                        color === c.name ? "border-bronze scale-110" : "border-ink/10"
                      )}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              <MagneticButton
                className="mt-8 w-full"
                onClick={() => {
                  addToCart(product.slug, color ?? product.colors[0].name);
                  setAdded(true);
                  setTimeout(() => {
                    setAdded(false);
                    onClose();
                  }, 900);
                }}
              >
                {added ? "Added to Bag" : "Add to Bag"}
              </MagneticButton>
              <Link
                href={`/product/${product.slug}/`}
                className="link-line eyebrow mx-auto mt-5 text-ink/60"
              >
                View Full Details
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
