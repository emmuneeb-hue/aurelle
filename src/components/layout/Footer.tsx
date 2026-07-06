"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/ui/Reveal";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "Women", href: "/collections/women" },
      { label: "Men", href: "/collections/men" },
      { label: "Watches", href: "/watches" },
      { label: "Wishlist", href: "/wishlist" },
    ],
  },
  {
    title: "House",
    links: [
      { label: "About", href: "/about" },
      { label: "Journal", href: "/journal" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Care",
    links: [
      { label: "Shipping & Returns", href: "/contact" },
      { label: "Repairs", href: "/contact" },
      { label: "Leather Care", href: "/journal" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
        <FadeUp>
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <p className="eyebrow text-cream/40">Newsletter</p>
              <h3 className="display mt-4 text-4xl md:text-6xl">
                Letters from <span className="italic text-bronze">the atelier</span>
              </h3>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/60">
                One considered email a month — new pieces, craft stories, and early
                access to numbered editions. Never noise.
              </p>
              {sent ? (
                <p className="eyebrow mt-8 text-bronze">Welcome to the house.</p>
              ) : (
                <form
                  className="mt-8 flex max-w-md items-center border-b border-cream/25 pb-3 focus-within:border-bronze transition-colors"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.includes("@")) setSent(true);
                  }}
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-cream/35"
                  />
                  <button aria-label="Subscribe" className="text-bronze hover:translate-x-1 transition-transform">
                    <ArrowRight size={18} />
                  </button>
                </form>
              )}
            </div>

            <div className="grid grid-cols-3 gap-8">
              {COLUMNS.map((col) => (
                <div key={col.title}>
                  <p className="eyebrow text-cream/40">{col.title}</p>
                  <ul className="mt-5 space-y-3">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <Link href={l.href} className="link-line text-sm text-cream/75 hover:text-cream">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </FadeUp>

        <div className="mt-24 border-t border-cream/15 pt-10">
          <p className="display text-center text-[18vw] leading-none text-cream/[0.07] select-none md:text-[13vw]">
            AURELLE
          </p>
          <div className="mt-8 flex flex-col items-center justify-between gap-6 text-xs text-cream/40 md:flex-row">
            <p>
              © {new Date().getFullYear()} AURELLE. A fictional brand — designed &amp; built by{" "}
              <span className="text-bronze">Muhammad Muneeb</span>.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="link-line hover:text-bronze transition-colors">Instagram</a>
              <a href="#" className="link-line hover:text-bronze transition-colors">Pinterest</a>
              <a href="#" className="link-line hover:text-bronze transition-colors">YouTube</a>
            </div>
            <p>Crafted for Timeless Living</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
