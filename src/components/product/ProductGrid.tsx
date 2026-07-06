"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { QuickView } from "./QuickView";

type Sort = "featured" | "price-asc" | "price-desc" | "rating";

const SORTS: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export function ProductGrid({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<Sort>("featured");
  const [colorFilter, setColorFilter] = useState<string | null>(null);
  const [quick, setQuick] = useState<Product | null>(null);
  const [sortOpen, setSortOpen] = useState(false);

  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => p.colors.forEach((c) => map.set(c.name, c.hex)));
    return [...map.entries()];
  }, [products]);

  const visible = useMemo(() => {
    let list = colorFilter
      ? products.filter((p) => p.colors.some((c) => c.name === colorFilter))
      : [...products];
    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
      default: list.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    }
    return list;
  }, [products, sort, colorFilter]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-6 border-b border-line pb-6">
        <div className="flex items-center gap-4">
          <span className="eyebrow text-ink/40">Colour</span>
          <div className="flex gap-2.5">
            <button
              onClick={() => setColorFilter(null)}
              className={clsx(
                "eyebrow px-2 py-1 transition-colors",
                !colorFilter ? "text-bronze" : "text-ink/40 hover:text-ink"
              )}
            >
              All
            </button>
            {allColors.map(([name, hex]) => (
              <button
                key={name}
                title={name}
                onClick={() => setColorFilter(colorFilter === name ? null : name)}
                className={clsx(
                  "h-5 w-5 rounded-full border-2 transition-all",
                  colorFilter === name ? "border-bronze scale-110" : "border-ink/10 hover:border-ink/30"
                )}
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setSortOpen((v) => !v)}
            className="eyebrow flex items-center gap-2 text-ink/60 hover:text-ink transition-colors"
          >
            {SORTS.find((s) => s.value === sort)?.label}
            <ChevronDown size={14} className={clsx("transition-transform", sortOpen && "rotate-180")} />
          </button>
          {sortOpen && (
            <div className="absolute right-0 top-full z-20 mt-3 w-52 border border-line bg-cream shadow-lg">
              {SORTS.map((s) => (
                <button
                  key={s.value}
                  onClick={() => { setSort(s.value); setSortOpen(false); }}
                  className={clsx(
                    "block w-full px-5 py-3 text-left text-xs tracking-widest uppercase transition-colors hover:bg-ink/5",
                    sort === s.value && "text-bronze"
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="eyebrow mb-8 text-ink/35">{visible.length} pieces</p>

      <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16">
        {visible.map((p, i) => (
          <ProductCard key={p.slug} product={p} index={i} onQuickView={setQuick} />
        ))}
      </div>

      <QuickView product={quick} onClose={() => setQuick(null)} />
    </div>
  );
}
