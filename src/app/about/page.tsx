import type { Metadata } from "next";
import { IMAGES } from "@/data";
import { FadeUp, ImageReveal, WordsReveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "About" };

const VALUES = [
  {
    n: "01",
    title: "Fewer, better",
    copy: "We release a handful of designs a year and retire almost none. A piece enters the line only when we cannot improve it further.",
  },
  {
    n: "02",
    title: "Repair over replace",
    copy: "Every AURELLE piece carries a lifetime repair guarantee. Our restoration bench is the busiest corner of the atelier — by design.",
  },
  {
    n: "03",
    title: "Signed work",
    copy: "Each product is finished by a single artisan who signs it. Craft without accountability is just manufacturing.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 md:pt-44">
      <header className="mx-auto max-w-[1600px] px-5 md:px-10">
        <FadeUp>
          <p className="eyebrow text-bronze">The House</p>
        </FadeUp>
        <WordsReveal
          as="h1"
          text="Nothing here is in a hurry."
          className="display mt-4 max-w-5xl text-6xl md:text-[7vw]"
        />
      </header>

      <div className="mx-auto mt-20 max-w-[1600px] px-5 md:px-10">
        <ImageReveal src={IMAGES.about} alt="The AURELLE atelier" className="aspect-[21/9]" parallax={10} />
      </div>

      <section className="mx-auto grid max-w-[1600px] gap-12 px-5 py-28 md:grid-cols-2 md:px-10 md:py-40">
        <FadeUp>
          <p className="display text-3xl italic leading-snug text-bronze md:text-4xl">
            “Luxury is not what a thing costs. It is how long someone was
            allowed to take making it.”
          </p>
          <p className="eyebrow mt-6 text-ink/40">— Founding principle, 1987</p>
        </FadeUp>
        <FadeUp delay={0.15}>
          <div className="space-y-6 leading-relaxed text-ink/65">
            <p>
              AURELLE began as a two-person leather workshop and has grown,
              deliberately slowly, into a house that makes bags, small goods,
              fragrance and watches. We still cut every hide by hand. We still
              turn away more work than we accept.
            </p>
            <p>
              Our atelier employs thirty-one artisans, four watchmakers and one
              perfumer. Together they produce fewer pieces in a year than most
              maisons ship in a week — and each one is built, checked and signed
              as if it were the only one.
            </p>
          </div>
        </FadeUp>
      </section>

      <section className="border-t border-line bg-[#f0ece4] py-28 md:py-36">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid gap-14 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <FadeUp key={v.n} delay={i * 0.12}>
                <p className="display text-6xl text-bronze/40">{v.n}</p>
                <h3 className="display mt-4 text-3xl">{v.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/60">{v.copy}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 py-28 md:grid-cols-12 md:px-10 md:py-40">
        <div className="md:col-span-5">
          <ImageReveal src={IMAGES.atelier} alt="Hands at work in the atelier" className="aspect-[3/4]" parallax={8} />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <WordsReveal as="h2" text="Come see the bench." className="display text-5xl md:text-6xl" />
          <FadeUp delay={0.1}>
            <p className="mt-6 max-w-md leading-relaxed text-ink/60">
              The atelier is open to clients by appointment. Watch your
              commission being made, meet the artisan who signs it, and leave
              your initials in the guest ledger we have kept since day one.
            </p>
            <a href="/contact/" className="link-line eyebrow mt-8 inline-block">
              Book a Visit
            </a>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
