"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

/** Fade + rise on scroll. */
export function FadeUp({
  children,
  className,
  delay = 0,
  y = 40,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }
      );
    });
    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Splits text into lines revealed with a mask stagger. */
export function TextReveal({
  text,
  className,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const spans = el.querySelectorAll(".line-mask > span");
    const ctx = gsap.context(() => {
      gsap.to(spans, {
        y: 0,
        duration: 1.2,
        stagger: 0.09,
        ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    });
    return () => ctx.revert();
  }, [text]);

  const words = text.split(" ");

  const TagAny = Tag as "h2";
  return (
    <TagAny ref={ref} className={className} aria-label={text}>
      <span className="line-mask" aria-hidden>
        <span>
          {words.map((w, i) => (
            <span key={i} className="inline-block">
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      </span>
    </TagAny>
  );
}

/** Word-level staggered headline reveal. */
export function WordsReveal({
  text,
  className,
  as: Tag = "h2",
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const words = el.querySelectorAll(".wr-word > span");
    const ctx = gsap.context(() => {
      gsap.to(words, {
        y: 0,
        duration: 1.15,
        stagger: 0.06,
        delay,
        ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
    });
    return () => ctx.revert();
  }, [text, delay]);

  const TagAny = Tag as "h2";
  return (
    <TagAny ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="wr-word inline-block overflow-hidden align-bottom" aria-hidden>
          <span className="inline-block translate-y-[115%]">{w}&nbsp;</span>
        </span>
      ))}
    </TagAny>
  );
}

/** Image that unveils with a clip-path wipe and subtle scale. */
export function ImageReveal({
  src,
  alt,
  className,
  imgClassName,
  parallax = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  parallax?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const img = imgRef.current!;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrap,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.4,
          ease: "power4.inOut",
          scrollTrigger: { trigger: wrap, start: "top 85%" },
        }
      );
      gsap.fromTo(
        img,
        { scale: 1.25 },
        {
          scale: 1,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: wrap, start: "top 85%" },
        }
      );
      if (parallax > 0) {
        gsap.to(img, {
          yPercent: parallax,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });
    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={wrapRef} className={clsx("overflow-hidden", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        className={clsx("h-full w-full object-cover will-change-transform", imgClassName)}
      />
    </div>
  );
}
