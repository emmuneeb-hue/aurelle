import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories } from "@/data";
import { CollectionView } from "@/components/sections/CollectionView";
import type { CollectionSlug } from "@/types";

const COLLECTIONS: Record<CollectionSlug, { title: string; intro: string }> = {
  women: {
    title: "Women",
    intro:
      "Handbags, accessories and fragrance — softness held in structure. Every piece in the women's line is made to be worn daily and kept for good.",
  },
  men: {
    title: "Men",
    intro:
      "Leather goods, essentials and timepieces — utility refined to its final form. Nothing decorative, nothing disposable.",
  },
};

export function generateStaticParams() {
  return [{ slug: "women" }, { slug: "men" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return { title: COLLECTIONS[slug as CollectionSlug]?.title ?? "Collection" };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = COLLECTIONS[slug as CollectionSlug];
  if (!meta) notFound();

  const cats = categories.filter((c) => c.collection === slug);
  return <CollectionView title={meta.title} intro={meta.intro} categories={cats} />;
}
