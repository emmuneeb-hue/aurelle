"use client";

import { useRef } from "react";
import gsap from "gsap";
import clsx from "clsx";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  variant?: "solid" | "outline" | "ghost";
}

export function MagneticButton({
  children,
  className,
  strength = 0.35,
  variant = "solid",
  ...rest
}: Props) {
  const ref = useRef<HTMLButtonElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current!;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, { x: x * strength, y: y * strength, duration: 0.4, ease: "power3" });
  };

  const onLeave = () => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={clsx(
        "eyebrow inline-flex items-center justify-center gap-3 px-9 py-4 transition-colors duration-500 cursor-pointer",
        variant === "solid" && "bg-ink text-cream hover:bg-bronze",
        variant === "outline" &&
          "border border-ink/30 text-ink hover:border-bronze hover:text-bronze",
        variant === "ghost" && "text-ink hover:text-bronze",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
