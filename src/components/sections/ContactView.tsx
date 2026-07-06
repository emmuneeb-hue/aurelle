"use client";

import { useState } from "react";
import { FadeUp, WordsReveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

function Field({
  label,
  type = "text",
  textarea = false,
}: {
  label: string;
  type?: string;
  textarea?: boolean;
}) {
  const [focus, setFocus] = useState(false);
  const [value, setValue] = useState("");
  const active = focus || value.length > 0;
  const cls =
    "w-full border-b border-ink/20 bg-transparent pb-3 pt-6 text-sm outline-none transition-colors focus:border-bronze";

  return (
    <label className="relative block">
      <span
        className={`eyebrow pointer-events-none absolute left-0 transition-all duration-300 ${
          active ? "top-0 text-[10px] text-bronze" : "top-6 text-ink/40"
        }`}
      >
        {label}
      </span>
      {textarea ? (
        <textarea
          rows={4}
          className={cls}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
        />
      ) : (
        <input
          type={type}
          className={cls}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
        />
      )}
    </label>
  );
}

export function ContactView() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-32 md:pt-44">
      <div className="mx-auto grid max-w-[1600px] gap-16 px-5 pb-28 md:grid-cols-2 md:px-10 md:pb-40">
        <div>
          <FadeUp>
            <p className="eyebrow text-bronze">Contact</p>
          </FadeUp>
          <WordsReveal as="h1" text="Write to the house" className="display mt-4 text-6xl md:text-7xl" />
          <FadeUp delay={0.15}>
            <p className="mt-8 max-w-md leading-relaxed text-ink/60">
              Commissions, repairs, atelier visits or press — every message is
              read by a person, and answered within two working days.
            </p>
            <div className="mt-12 space-y-6 text-sm text-ink/60">
              <div>
                <p className="eyebrow text-ink/40">Atelier</p>
                <p className="mt-2">14 Rue de la Verrerie, Paris 75004</p>
              </div>
              <div>
                <p className="eyebrow text-ink/40">Email</p>
                <p className="mt-2">maison@aurelle.example</p>
              </div>
              <div>
                <p className="eyebrow text-ink/40">Hours</p>
                <p className="mt-2">Tuesday — Saturday, by appointment</p>
              </div>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.2}>
          {sent ? (
            <div className="flex h-full flex-col items-start justify-center">
              <p className="display text-4xl italic text-bronze">Thank you.</p>
              <p className="mt-4 text-ink/60">Your message is on its way to the atelier.</p>
            </div>
          ) : (
            <form
              className="space-y-8"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <Field label="Full Name" />
              <Field label="Email Address" type="email" />
              <Field label="Subject" />
              <Field label="Your Message" textarea />
              <MagneticButton className="mt-4">Send Message</MagneticButton>
            </form>
          )}
        </FadeUp>
      </div>
    </div>
  );
}
