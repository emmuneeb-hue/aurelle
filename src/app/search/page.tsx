"use client";

import { useMemo, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { products } from "@/data";
import { FadeUp, WordsReveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="pt-32 md:pt-44">
      <div className="mx-auto max-w-[1600px] px-5 pb-28 md:px-10 md:pb-40">
        <FadeUp>
          <p className="eyebrow text-bronze">Search</p>
        </FadeUp>
        <WordsReveal as="h1" text="What are you seeking?" className="display mt-4 text-5xl md:text-8xl" />

        <FadeUp delay={0.15}>
          <div className="mt-14 flex max-w-2xl items-center gap-4 border-b border-ink/25 pb-4 focus-within:border-bronze transition-colors">
            <SearchIcon size={20} className="text-ink/40" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try “tote”, “watch”, “fragrance”…"
              className="display flex-1 bg-transparent text-2xl italic outline-none placeholder:text-ink/25"
            />
          </div>
        </FadeUp>

        {query.trim() && (
          <p className="eyebrow mt-10 text-ink/40">
            {results.length} {results.length === 1 ? "piece" : "pieces"} found
          </p>
        )}

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8">
          {results.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
