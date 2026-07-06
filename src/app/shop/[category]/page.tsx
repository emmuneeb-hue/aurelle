import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, getCategory, productsByCategory } from "@/data";
import { CategoryView } from "@/components/sections/CategoryView";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  return { title: cat ? `${cat.name} — ${cat.collection === "women" ? "Women" : "Men"}` : "Shop" };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  return <CategoryView category={cat} products={productsByCategory(category)} />;
}
