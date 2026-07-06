"use client";

import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/data";
import { FadeUp, WordsReveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function CartPage() {
  const { cartProducts, cartTotal, setQty, removeFromCart, hydrated } = useStore();

  return (
    <div className="pt-32 md:pt-44">
      <div className="mx-auto max-w-[1200px] px-5 pb-28 md:px-10 md:pb-40">
        <FadeUp>
          <p className="eyebrow text-bronze">Shopping Bag</p>
        </FadeUp>
        <WordsReveal as="h1" text="Your bag" className="display mt-4 text-6xl md:text-8xl" />

        {!hydrated ? (
          <div className="mt-16 space-y-4">
            {[0, 1].map((i) => <div key={i} className="skeleton h-28 w-full" />)}
          </div>
        ) : cartProducts.length === 0 ? (
          <FadeUp delay={0.1}>
            <p className="mt-12 text-ink/60">Your bag is empty — for now.</p>
            <Link href="/collections/women" className="mt-8 inline-block">
              <MagneticButton>Explore the Collections</MagneticButton>
            </Link>
          </FadeUp>
        ) : (
          <div className="mt-16 grid gap-16 md:grid-cols-3">
            <div className="space-y-8 md:col-span-2">
              {cartProducts.map(({ item, product }) => (
                <div key={`${item.slug}-${item.color}`} className="flex gap-6 border-b border-line pb-8">
                  <Link href={`/product/${product.slug}/`} className="w-28 shrink-0 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.images[0]} alt={product.name} className="aspect-[3/4] w-full object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-sm font-medium">{product.name}</h3>
                        <p className="mt-1 text-xs text-ink/45">Colour: {item.color}</p>
                      </div>
                      <button
                        aria-label="Remove"
                        onClick={() => removeFromCart(item.slug, item.color)}
                        className="text-ink/35 transition-colors hover:text-bronze"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 border border-ink/15 px-3 py-1.5">
                        <button aria-label="Decrease" onClick={() => setQty(item.slug, item.color, item.qty - 1)} className="hover:text-bronze"><Minus size={13} /></button>
                        <span className="w-5 text-center text-sm tabular-nums">{item.qty}</span>
                        <button aria-label="Increase" onClick={() => setQty(item.slug, item.color, item.qty + 1)} className="hover:text-bronze"><Plus size={13} /></button>
                      </div>
                      <p className="text-sm">{formatPrice(product.price * item.qty)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="h-fit border border-line p-8 md:sticky md:top-32">
              <p className="eyebrow text-ink/40">Summary</p>
              <div className="mt-6 space-y-3 text-sm text-ink/65">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span className="text-bronze">Complimentary</span></div>
              </div>
              <div className="mt-6 flex justify-between border-t border-line pt-6 text-lg">
                <span>Total</span><span>{formatPrice(cartTotal)}</span>
              </div>
              <MagneticButton className="mt-8 w-full" onClick={() => alert("This is a portfolio concept — checkout is not connected.")}>
                Proceed to Checkout
              </MagneticButton>
              <p className="mt-4 text-center text-[11px] text-ink/35">
                Portfolio demo — no real orders are placed.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
