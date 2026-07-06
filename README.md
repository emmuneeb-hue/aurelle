# AURELLE — Crafted for Timeless Living

A luxury e-commerce concept site built as a frontend portfolio showcase.
AURELLE is a **fictional** luxury house (leather goods, accessories, fragrance
and watches) — every product, story and review is original fiction.

## Highlights

- **Signature 3D showcase** — `/watches` features a scroll-driven watch
  assembly: eight components float exploded in space and assemble into the
  finished watch as you scroll, built procedurally with React Three Fiber
  (no downloaded models).
- **Cinematic motion system** — preloader, Lenis smooth scroll, GSAP
  ScrollTrigger reveals (word stagger, clip-path image wipes, parallax),
  magnetic buttons, custom cursor, drag carousel.
- **Complete e-commerce flow** — collections → categories (filter/sort/quick
  view) → product detail (gallery, sticky purchase panel, accordions, related
  and recently-viewed) → cart and wishlist persisted in localStorage.
- **Fully static** — Next.js App Router static export; deploys to any CDN.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS v4
· GSAP + ScrollTrigger · Lenis · Framer Motion · Three.js + React Three Fiber + drei
· lucide-react

## Run locally

```bash
npm install
npm run dev
```

## Build & deploy

```bash
npm run build   # outputs static site to ./out
```

The `netlify.toml` is preconfigured (`publish = "out"`).

## Structure

```
src/
  app/          # routes (home, collections, shop, product, watches, journal, …)
  components/
    layout/     # navbar, footer, preloader, cursor
    providers/  # Lenis smooth scroll
    product/    # cards, grid, quick view
    sections/   # per-page client sections
    three/      # the 3D watch experience
    ui/         # motion primitives (reveals, magnetic button)
  data/         # mock catalog, journal, testimonials (CMS-replaceable)
  lib/          # cart/wishlist store
  types/
```

## Notes

- Imagery is hot-linked from Unsplash under their license; swap for owned
  assets in production.
- Tip: append `#demo` to `/watches` to run the assembly animation without
  scrolling.
