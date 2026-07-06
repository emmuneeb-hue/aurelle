"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { getProduct } from "@/data";
import type { Product } from "@/types";
import { FadeUp, WordsReveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProductCard } from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { wishlist, hydrated } = useStore();
  const items = wishlist.map(getProduct).filter((p): p is Product => !!p);

  return (
    <div className="pt-32 md:pt-44">
      <div className="mx-auto max-w-[1600px] px-5 pb-28 md:px-10 md:pb-40">
        <FadeUp>
          <p className="eyebrow text-bronze">Saved Pieces</p>
        </FadeUp>
        <WordsReveal as="h1" text="Wishlist" className="display mt-4 text-6xl md:text-8xl" />

        {!hydrated ? (
          <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[0, 1, 2, 3].map((i) => <div key={i} className="skeleton aspect-[3/4]" />)}
          </div>
        ) : items.length === 0 ? (
          <FadeUp delay={0.1}>
            <p className="mt-12 text-ink/60">
              Nothing saved yet. Tap the heart on any piece to keep it here.
            </p>
            <Link href="/collections/women" className="mt-8 inline-block">
              <MagneticButton>Start Exploring</MagneticButton>
            </Link>
          </FadeUp>
        ) : (
          <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8">
            {items.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
