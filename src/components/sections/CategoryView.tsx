"use client";

import type { Category, Product } from "@/types";
import { FadeUp, WordsReveal } from "@/components/ui/Reveal";
import { ProductGrid } from "@/components/product/ProductGrid";

export function CategoryView({
  category,
  products,
}: {
  category: Category;
  products: Product[];
}) {
  return (
    <div>
      {/* Hero banner */}
      <header className="relative flex h-[62svh] items-end overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={category.hero}
          alt={category.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/25" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-14 text-cream md:px-10 md:pb-20">
          <FadeUp>
            <p className="eyebrow text-cream/70">
              {category.collection === "women" ? "Women" : "Men"} — Collection
            </p>
          </FadeUp>
          <WordsReveal
            as="h1"
            text={category.name}
            className="display mt-4 text-[15vw] leading-none md:text-[8vw]"
          />
        </div>
      </header>

      {/* Editorial intro */}
      <section className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-8 md:grid-cols-12">
          <FadeUp className="md:col-span-4">
            <p className="display text-3xl italic text-bronze">{category.tagline}</p>
          </FadeUp>
          <FadeUp delay={0.1} className="md:col-span-6 md:col-start-6">
            <p className="text-lg leading-relaxed text-ink/65">{category.intro}</p>
          </FadeUp>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-[1600px] px-5 pb-28 md:px-10 md:pb-40">
        <ProductGrid products={products} />
      </section>
    </div>
  );
}
