"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { IMAGES, featuredProducts, journal, testimonials } from "@/data";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FadeUp, ImageReveal, WordsReveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/product/ProductCard";

gsap.registerPlugin(ScrollTrigger);

/* ---------------- HERO ---------------- */

export function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const wrap = wrapRef.current!;
    const img = imgRef.current!;
    const ctx = gsap.context(() => {
      // slow cinematic zoom
      gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 2.4, ease: "power2.out" });
      // parallax out on scroll
      gsap.to(img, {
        yPercent: 18,
        scale: 1.06,
        ease: "none",
        scrollTrigger: { trigger: wrap, start: "top top", end: "bottom top", scrub: true },
      });
      // mouse drift
      const onMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 12;
        gsap.to(img, { x, y, duration: 1.2, ease: "power2.out" });
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapRef} className="relative flex h-[100svh] items-end overflow-hidden">
      <div ref={imgRef} className="absolute inset-0 will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={IMAGES.heroMain}
          alt="AURELLE — editorial campaign"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/20" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-16 md:px-10 md:pb-24 text-cream">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="eyebrow text-cream/70"
        >
          Maison AURELLE — Est. 1987
        </motion.p>
        <WordsReveal
          as="h1"
          text="Crafted for Timeless Living"
          className="display mt-6 max-w-5xl text-[13vw] leading-[0.92] md:text-[7.5vw]"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <MagneticButton
            className="!bg-cream !text-ink hover:!bg-bronze hover:!text-cream"
            onClick={() => router.push("/collections/women/")}
          >
            Explore Women <ArrowRight size={14} />
          </MagneticButton>
          <MagneticButton
            variant="outline"
            className="!border-cream/40 !text-cream hover:!border-bronze"
            onClick={() => router.push("/collections/men/")}
          >
            Explore Men
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 right-8 z-10 hidden items-center gap-3 text-cream/70 md:flex"
      >
        <span className="eyebrow">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown size={16} />
        </motion.span>
      </motion.div>
    </section>
  );
}

/* ---------------- MARQUEE ---------------- */

export function Marquee() {
  const items = ["Full-Grain Leather", "Swiss Movements", "Hand Stitched", "Lifetime Repairs", "Numbered Editions"];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line bg-cream py-5">
      <div className="marquee-track flex w-max items-center gap-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="eyebrow whitespace-nowrap text-ink/60">{item}</span>
            <span className="h-1 w-1 rounded-full bg-bronze" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- BRAND STORY ---------------- */

export function BrandStory() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
      <div className="grid items-center gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <FadeUp>
            <p className="eyebrow text-bronze">The House</p>
          </FadeUp>
          <WordsReveal
            as="h2"
            text="Built to last, not to be replaced."
            className="display mt-6 text-5xl md:text-7xl"
          />
          <FadeUp delay={0.15}>
            <p className="mt-8 max-w-md leading-relaxed text-ink/60">
              Since 1987, AURELLE has made a narrow promise and kept it: leather,
              metal and movement assembled by hand, to a standard measured in
              decades. We produce little, repair everything, and sign each piece.
            </p>
            <Link href="/about" className="link-line eyebrow mt-10 inline-block text-ink">
              Our Story
            </Link>
          </FadeUp>
        </div>
        <div className="relative md:col-span-7">
          <ImageReveal
            src={IMAGES.storyA}
            alt="Editorial campaign"
            className="aspect-[4/5] w-4/5"
            parallax={8}
          />
          <div className="absolute -bottom-16 right-0 w-2/5 shadow-2xl">
            <ImageReveal src={IMAGES.storyB} alt="Atelier detail" className="aspect-[3/4]" parallax={14} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FEATURED COLLECTIONS ---------------- */

export function FeaturedCollections() {
  const cards = [
    { title: "Women", href: "/collections/women", img: IMAGES.women, tagline: "Softness, structured" },
    { title: "Men", href: "/collections/men", img: IMAGES.men, tagline: "Utility, refined" },
  ];
  return (
    <section className="mx-auto max-w-[1600px] px-5 pb-28 md:px-10 md:pb-40">
      <FadeUp>
        <p className="eyebrow text-bronze">Collections</p>
        <h2 className="display mt-4 text-5xl md:text-6xl">Two lines, one standard</h2>
      </FadeUp>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {cards.map((c, i) => (
          <FadeUp key={c.title} delay={i * 0.12}>
            <Link href={c.href} className="group relative block overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.img}
                alt={`${c.title} collection`}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105 md:aspect-[3/4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent transition-opacity duration-700 group-hover:opacity-80" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-cream md:p-12">
                <p className="eyebrow text-cream/70">{c.tagline}</p>
                <div className="mt-3 flex items-center justify-between">
                  <h3 className="display text-5xl md:text-6xl">{c.title}</h3>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/40 transition-all duration-500 group-hover:bg-bronze group-hover:border-bronze group-hover:rotate-45">
                    <ArrowRight size={18} />
                  </span>
                </div>
              </div>
            </Link>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

/* ---------------- FEATURED PRODUCTS (drag row) ---------------- */

export function FeaturedProducts() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ startX: 0, scrollLeft: 0, active: false });

  const onDown = (e: React.PointerEvent) => {
    const el = scrollerRef.current!;
    drag.current = { startX: e.clientX, scrollLeft: el.scrollLeft, active: true };
    setDragging(true);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    scrollerRef.current!.scrollLeft = drag.current.scrollLeft - (e.clientX - drag.current.startX);
  };
  const end = () => { drag.current.active = false; setDragging(false); };

  return (
    <section className="border-y border-line bg-[#f0ece4] py-28 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <FadeUp>
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow text-bronze">Selected Works</p>
              <h2 className="display mt-4 text-5xl md:text-6xl">House favourites</h2>
            </div>
            <p className="eyebrow hidden text-ink/40 md:block">[ Drag to explore ]</p>
          </div>
        </FadeUp>
      </div>
      <div
        ref={scrollerRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={end}
        onPointerLeave={end}
        className={`no-scrollbar mt-14 flex gap-6 overflow-x-auto px-5 md:px-10 ${dragging ? "cursor-grabbing" : "cursor-grab"} select-none`}
      >
        {featuredProducts().map((p, i) => (
          <div key={p.slug} className="w-[70vw] shrink-0 sm:w-[38vw] md:w-[24vw]">
            <ProductCard product={p} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- WATCH TEASER ---------------- */

export function WatchTeaser() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const img = wrap.querySelector("img")!;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -12, scale: 1.15 },
        {
          yPercent: 12,
          scale: 1.15,
          ease: "none",
          scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapRef} className="relative overflow-hidden bg-ink py-36 text-cream md:py-52">
      <div className="absolute inset-0 opacity-35">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMAGES.watchTeaser} alt="" aria-hidden loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="relative mx-auto max-w-[1600px] px-5 text-center md:px-10">
        <FadeUp>
          <p className="eyebrow text-bronze">Signature Piece</p>
        </FadeUp>
        <WordsReveal
          as="h2"
          text="The Calibre One"
          className="display mt-6 text-6xl md:text-[8vw]"
        />
        <FadeUp delay={0.15}>
          <p className="mx-auto mt-8 max-w-xl leading-relaxed text-cream/60">
            Seventy-two hours of assembly. Six positions of regulation. One
            interactive experience — watch it come together, piece by piece.
          </p>
          <div className="mt-12 flex justify-center">
            <Link href="/watches">
              <MagneticButton className="!bg-bronze !text-cream hover:!bg-cream hover:!text-ink">
                Experience the Assembly <ArrowRight size={14} />
              </MagneticButton>
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */

export function Testimonials() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
      <FadeUp>
        <p className="eyebrow text-center text-bronze">Words from Owners</p>
      </FadeUp>
      <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
        {testimonials.map((t, i) => (
          <FadeUp key={t.author} delay={i * 0.12} className="text-center md:text-left">
            <p className="display text-2xl italic leading-snug md:text-[1.7rem]">
              “{t.quote}”
            </p>
            <p className="eyebrow mt-6 text-ink">{t.author}</p>
            <p className="mt-1 text-xs text-ink/45">{t.role}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

/* ---------------- JOURNAL TEASER ---------------- */

export function JournalTeaser() {
  return (
    <section className="border-t border-line bg-[#f0ece4] py-28 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <FadeUp>
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow text-bronze">Journal</p>
              <h2 className="display mt-4 text-5xl md:text-6xl">From the atelier</h2>
            </div>
            <Link href="/journal" className="link-line eyebrow hidden text-ink md:block">
              All Stories
            </Link>
          </div>
        </FadeUp>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {journal.slice(0, 3).map((post, i) => (
            <FadeUp key={post.slug} delay={i * 0.1}>
              <Link href={`/journal/${post.slug}/`} className="group block">
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.hero}
                    alt={post.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                  />
                </div>
                <p className="eyebrow mt-5 text-bronze">{post.category} · {post.readTime}</p>
                <h3 className="display mt-2 text-2xl leading-tight group-hover:text-bronze transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-ink/55">{post.excerpt}</p>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
