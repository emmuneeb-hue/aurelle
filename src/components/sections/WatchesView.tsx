"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { productsByCategory } from "@/data";
import { FadeUp, WordsReveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";

const WatchExperience = dynamic(
  () => import("@/components/three/WatchExperience").then((m) => m.WatchExperience),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-screen items-center justify-center bg-ink">
        <p className="eyebrow animate-pulse text-cream/50">Preparing the bench…</p>
      </div>
    ),
  }
);

export function WatchesView() {
  const watches = productsByCategory("watches");

  return (
    <div className="bg-ink text-cream">
      {/* Intro */}
      <header className="relative flex h-[100svh] flex-col items-center justify-center px-5 text-center">
        <FadeUp>
          <p className="eyebrow text-bronze">Signature Showcase</p>
        </FadeUp>
        <WordsReveal
          as="h1"
          text="Anatomy of the Calibre One"
          className="display mt-6 max-w-5xl text-6xl md:text-[7vw]"
        />
        <FadeUp delay={0.2}>
          <p className="mx-auto mt-8 max-w-lg leading-relaxed text-cream/55">
            Eight components. Seventy-two hours at the bench. Scroll, and watch
            our flagship automatic assemble itself in front of you.
          </p>
        </FadeUp>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 flex flex-col items-center gap-3 text-cream/50"
        >
          <span className="eyebrow">Scroll to assemble</span>
          <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ArrowDown size={16} />
          </motion.span>
        </motion.div>
      </header>

      {/* 3D scroll experience */}
      <WatchExperience />

      {/* Specs */}
      <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
        <FadeUp>
          <p className="eyebrow text-bronze">Specifications</p>
          <h2 className="display mt-4 text-4xl md:text-6xl">Measured in decades</h2>
        </FadeUp>
        <div className="mt-16 grid gap-px overflow-hidden border border-cream/10 bg-cream/10 md:grid-cols-4">
          {[
            ["38.5mm", "Brushed 316L case"],
            ["41 hours", "Power reserve"],
            ["±4 s/day", "Hand regulation"],
            ["Lifetime", "Repair guarantee"],
          ].map(([big, small], i) => (
            <FadeUp key={big} delay={i * 0.08} className="bg-ink p-10 text-center">
              <p className="display text-4xl text-bronze md:text-5xl">{big}</p>
              <p className="eyebrow mt-3 text-cream/45">{small}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* The collection */}
      <section className="bg-cream px-5 py-28 text-ink md:px-10 md:py-40">
        <div className="mx-auto max-w-[1600px]">
          <FadeUp>
            <p className="eyebrow text-bronze">The Collection</p>
            <h2 className="display mt-4 text-4xl md:text-6xl">Three ways to keep time</h2>
          </FadeUp>
          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
            {watches.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
