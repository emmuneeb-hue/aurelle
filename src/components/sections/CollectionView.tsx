"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/types";
import { FadeUp, ImageReveal, WordsReveal } from "@/components/ui/Reveal";
import { productsByCategory } from "@/data";

export function CollectionView({
  title,
  intro,
  categories,
}: {
  title: string;
  intro: string;
  categories: Category[];
}) {
  return (
    <div className="pt-32 md:pt-44">
      <header className="mx-auto max-w-[1600px] px-5 md:px-10">
        <FadeUp>
          <p className="eyebrow text-bronze">Collection</p>
        </FadeUp>
        <WordsReveal as="h1" text={title} className="display mt-4 text-[18vw] leading-none md:text-[10vw]" />
        <FadeUp delay={0.15}>
          <p className="mt-8 max-w-xl leading-relaxed text-ink/60">{intro}</p>
        </FadeUp>
      </header>

      <div className="mx-auto max-w-[1600px] space-y-24 px-5 py-24 md:space-y-36 md:px-10 md:py-36">
        {categories.map((c, i) => {
          const count = productsByCategory(c.slug).length;
          const href = c.slug === "watches" ? "/watches/" : `/shop/${c.slug}/`;
          const even = i % 2 === 0;
          return (
            <Link
              key={c.slug}
              href={href}
              className={`group grid items-center gap-10 md:grid-cols-12 ${even ? "" : ""}`}
            >
              <div className={even ? "md:col-span-7" : "md:col-span-7 md:order-2"}>
                <ImageReveal
                  src={c.hero}
                  alt={c.name}
                  className="aspect-[16/10]"
                  imgClassName="transition-transform duration-[1.4s] group-hover:scale-105"
                  parallax={6}
                />
              </div>
              <div className={even ? "md:col-span-5 md:pl-8" : "md:col-span-5 md:order-1 md:pr-8"}>
                <FadeUp>
                  <p className="eyebrow text-ink/40">
                    [ {String(count).padStart(2, "0")} pieces ]
                  </p>
                  <h2 className="display mt-4 text-5xl transition-colors group-hover:text-bronze md:text-6xl">
                    {c.name}
                  </h2>
                  <p className="display mt-2 text-xl italic text-bronze">{c.tagline}</p>
                  <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/60">{c.intro}</p>
                  <span className="link-line eyebrow mt-8 inline-flex items-center gap-2 text-ink">
                    Discover <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </FadeUp>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
