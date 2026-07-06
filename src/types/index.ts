export type CollectionSlug = "women" | "men";

export interface Category {
  slug: string;
  name: string;
  collection: CollectionSlug;
  tagline: string;
  intro: string;
  hero: string;
}

export interface Product {
  slug: string;
  name: string;
  price: number;
  category: string;
  collection: CollectionSlug;
  images: [string, string];
  colors: { name: string; hex: string }[];
  rating: number;
  reviews: number;
  description: string;
  materials: string[];
  craftsmanship: string;
  featured?: boolean;
}

export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  hero: string;
  category: string;
  body: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}
