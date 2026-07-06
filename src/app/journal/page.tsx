import type { Metadata } from "next";
import Link from "next/link";
import { journal } from "@/data";
import { FadeUp, ImageReveal, WordsReveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Journal" };

export default function JournalPage() {
  const [lead, ...rest] = journal;
  return (
    <div className="pt-32 md:pt-44">
      <header className="mx-auto max-w-[1600px] px-5 md:px-10">
        <FadeUp>
          <p className="eyebrow text-bronze">Journal</p>
        </FadeUp>
        <WordsReveal as="h1" text="Notes from the atelier" className="display mt-4 text-6xl md:text-[7.5vw]" />
      </header>

      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
        {/* Lead story */}
        <Link href={`/journal/${lead.slug}/`} className="group grid items-center gap-10 md:grid-cols-2">
          <ImageReveal
            src={lead.hero}
            alt={lead.title}
            className="aspect-[4/3]"
            imgClassName="transition-transform duration-[1.4s] group-hover:scale-105"
          />
          <FadeUp>
            <p className="eyebrow text-bronze">{lead.category} · {lead.readTime}</p>
            <h2 className="display mt-4 text-4xl leading-tight transition-colors group-hover:text-bronze md:text-6xl">
              {lead.title}
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ink/60">{lead.excerpt}</p>
            <span className="link-line eyebrow mt-8 inline-block">Read Story</span>
          </FadeUp>
        </Link>

        {/* Rest */}
        <div className="mt-28 grid gap-12 md:grid-cols-3">
          {rest.map((post, i) => (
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
                <h3 className="display mt-2 text-2xl leading-tight transition-colors group-hover:text-bronze">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-ink/55">{post.excerpt}</p>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </div>
  );
}
