"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart, Plus, Star } from "lucide-react";
import clsx from "clsx";
import type { Product } from "@/types";
import { formatPrice } from "@/data";
import { useStore } from "@/lib/store";

export function ProductCard({
  product,
  onQuickView,
  index = 0,
}: {
  product: Product;
  onQuickView?: (p: Product) => void;
  index?: number;
}) {
  const { toggleWishlist, inWishlist, addToCart } = useStore();
  const [added, setAdded] = useState(false);
  const wished = inWishlist(product.slug);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product.slug, product.colors[0].name);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.08, ease: [0.25, 1, 0.5, 1] }}
      className="group"
    >
      <Link href={`/product/${product.slug}/`} className="block">
        <div className="relative overflow-hidden bg-[#ece7de]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="aspect-[3/4] w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-0"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[1]}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-0 aspect-[3/4] h-full w-full scale-105 object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
          />

          {/* actions */}
          <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 translate-x-2 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
            <button
              aria-label="Add to wishlist"
              onClick={(e) => {
                e.preventDefault();
                toggleWishlist(product.slug);
              }}
              className={clsx(
                "flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-colors",
                wished ? "bg-bronze text-cream" : "bg-cream/85 text-ink hover:bg-bronze hover:text-cream"
              )}
            >
              <Heart size={15} fill={wished ? "currentColor" : "none"} />
            </button>
            {onQuickView && (
              <button
                aria-label="Quick view"
                onClick={(e) => {
                  e.preventDefault();
                  onQuickView(product);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/85 text-ink backdrop-blur transition-colors hover:bg-bronze hover:text-cream"
              >
                <Eye size={15} />
              </button>
            )}
          </div>

          {/* add to cart bar */}
          <button
            onClick={handleAdd}
            className="eyebrow absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-ink/90 py-4 text-cream backdrop-blur transition-transform duration-500 group-hover:translate-y-0 hover:bg-bronze"
          >
            {added ? "Added to Bag" : (<><Plus size={13} /> Add to Bag</>)}
          </button>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-medium tracking-wide">{product.name}</h3>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="flex items-center gap-1 text-[11px] text-ink/50">
                <Star size={11} className="fill-bronze text-bronze" />
                {product.rating} ({product.reviews})
              </span>
              <span className="flex gap-1.5">
                {product.colors.map((c) => (
                  <span
                    key={c.name}
                    title={c.name}
                    className="h-2.5 w-2.5 rounded-full border border-ink/15"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </span>
            </div>
          </div>
          <p className="text-sm text-ink/70">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </motion.div>
  );
}
