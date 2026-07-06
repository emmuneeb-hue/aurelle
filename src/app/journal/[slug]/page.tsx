import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getPost, journal } from "@/data";
import { FadeUp, ImageReveal, WordsReveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return journal.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return { title: getPost(slug)?.title ?? "Journal" };
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const next = journal[(journal.findIndex((p) => p.slug === slug) + 1) % journal.length];
  const date = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="pt-32 md:pt-44">
      <header className="mx-auto max-w-4xl px-5 text-center md:px-10">
        <FadeUp>
          <p className="eyebrow text-bronze">{post.category} · {date} · {post.readTime}</p>
        </FadeUp>
        <WordsReveal as="h1" text={post.title} className="display mt-6 text-5xl leading-tight md:text-7xl" />
      </header>

      <div className="mx-auto mt-16 max-w-[1200px] px-5 md:px-10">
        <ImageReveal src={post.hero} alt={post.title} className="aspect-[16/9]" parallax={8} />
      </div>

      <div className="mx-auto max-w-2xl space-y-8 px-5 py-20 md:py-28">
        {post.body.map((para, i) => (
          <FadeUp key={i} delay={0.05}>
            <p className={i === 0 ? "display text-2xl italic leading-relaxed text-ink/80" : "text-lg leading-relaxed text-ink/70"}>
              {para}
            </p>
          </FadeUp>
        ))}
      </div>

      <div className="border-t border-line">
        <Link href={`/journal/${next.slug}/`} className="group mx-auto block max-w-[1600px] px-5 py-20 text-center md:px-10">
          <p className="eyebrow text-ink/40">Next Story</p>
          <p className="display mt-4 text-4xl transition-colors group-hover:text-bronze md:text-6xl">
            {next.title}
          </p>
        </Link>
      </div>
    </article>
  );
}
