import {
  BrandStory,
  FeaturedCollections,
  FeaturedProducts,
  Hero,
  JournalTeaser,
  Marquee,
  Testimonials,
  WatchTeaser,
} from "@/components/sections/home";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <BrandStory />
      <FeaturedCollections />
      <FeaturedProducts />
      <WatchTeaser />
      <Testimonials />
      <JournalTeaser />
    </>
  );
}
