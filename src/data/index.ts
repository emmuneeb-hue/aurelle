import type { Category, JournalPost, Product, Testimonial } from "@/types";

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMAGES = {
  heroMain: u("photo-1490481651871-ab68de25d43d", 1800),
  storyA: u("photo-1496747611176-843222e1e57c", 1400),
  storyB: u("photo-1509631179647-0177331693ae", 1000),
  women: u("photo-1515886657613-9f3515b0c78f", 1400),
  men: u("photo-1507679799987-c73779587ccf", 1400),
  watchTeaser: u("photo-1523170335258-f5ed11844a49", 1600),
  about: u("photo-1441984904996-e0b6ba687e04", 1600),
  atelier: u("photo-1519415943484-9fa1873496d4", 1400),
};

export const categories: Category[] = [
  {
    slug: "handbags",
    name: "Handbags",
    collection: "women",
    tagline: "Carried through decades",
    intro:
      "Structured silhouettes cut from full-grain leather, finished by hand in our atelier. Each bag is built around a single principle: what you carry should outlast what it carries.",
    hero: u("photo-1584917865442-de89df76afd3", 1600),
  },
  {
    slug: "womens-accessories",
    name: "Accessories",
    collection: "women",
    tagline: "The quiet details",
    intro:
      "Silk, gold vermeil and vegetable-tanned leather. Small objects with disproportionate presence — designed to be noticed second, remembered first.",
    hero: u("photo-1469334031218-e382a71b716b", 1600),
  },
  {
    slug: "fragrances",
    name: "Fragrances",
    collection: "women",
    tagline: "Memory, bottled",
    intro:
      "Composed in Grasse from raw naturals. Our fragrances open quietly and settle into something you will spend years trying to describe.",
    hero: u("photo-1541643600914-78b084683601", 1600),
  },
  {
    slug: "wallets-bags",
    name: "Wallets & Bags",
    collection: "men",
    tagline: "Utility, refined",
    intro:
      "Briefcases, holdalls and card carriers in bridle leather. Hardware in solid brass, stitching in waxed linen — nothing that cannot be repaired.",
    hero: u("photo-1553062407-98eeb64c6a62", 1600),
  },
  {
    slug: "mens-accessories",
    name: "Accessories",
    collection: "men",
    tagline: "Considered essentials",
    intro:
      "Belts, eyewear and small leather goods reduced to their essential form. The luxury is in what we left out.",
    hero: u("photo-1511499767150-a48a237f0083", 1600),
  },
  {
    slug: "watches",
    name: "Watches",
    collection: "men",
    tagline: "Mechanics of patience",
    intro:
      "Swiss-assembled movements in cases of brushed steel and bronze. An AURELLE watch is regulated by hand across six positions before it ever leaves the bench.",
    hero: u("photo-1523275335684-37898b6baf30", 1600),
  },
];

export const products: Product[] = [
  // Handbags
  {
    slug: "the-margaux-tote",
    name: "The Margaux Tote",
    price: 1890,
    category: "handbags",
    collection: "women",
    images: [u("photo-1584917865442-de89df76afd3"), u("photo-1590874103328-eac38a683ce7")],
    colors: [
      { name: "Noir", hex: "#1a1a1a" },
      { name: "Cognac", hex: "#8b5a2b" },
      { name: "Ivory", hex: "#ece5d8" },
    ],
    rating: 4.9,
    reviews: 128,
    description:
      "An unlined tote in full-grain calfskin that softens and molds to its owner over years of use. One bag, cut from a single hide.",
    materials: ["Full-grain French calfskin", "Solid brass hardware", "Waxed linen thread"],
    craftsmanship:
      "Cut, skived and saddle-stitched by a single artisan over fourteen hours. The edges are hand-painted in five coats and burnished to glass.",
    featured: true,
  },
  {
    slug: "the-celeste-shoulder",
    name: "The Céleste Shoulder Bag",
    price: 1450,
    category: "handbags",
    collection: "women",
    images: [u("photo-1559563458-527698bf5295"), u("photo-1487222477894-8943e31ef7b2")],
    colors: [
      { name: "Bronze", hex: "#b78a56" },
      { name: "Noir", hex: "#1a1a1a" },
    ],
    rating: 4.8,
    reviews: 86,
    description:
      "A crescent silhouette in tumbled leather with a hand-polished clasp. Designed to sit close to the body and disappear into your day.",
    materials: ["Tumbled Italian leather", "Gold-plated clasp", "Suede lining"],
    craftsmanship:
      "The clasp alone passes through eleven hands — cast, ground, plated and polished before assembly.",
    featured: true,
  },
  {
    slug: "the-odile-mini",
    name: "The Odile Mini",
    price: 980,
    category: "handbags",
    collection: "women",
    images: [u("photo-1566150905458-1bf1fc113f0d"), u("photo-1591561954557-26941169b49e")],
    colors: [
      { name: "Sable", hex: "#c8b8a0" },
      { name: "Noir", hex: "#1a1a1a" },
    ],
    rating: 4.7,
    reviews: 54,
    description:
      "Our smallest bag and our most exacting. Every seam of the Odile is under tension, so the structure holds its line for decades.",
    materials: ["Box calfskin", "Palladium hardware", "Lambskin lining"],
    craftsmanship:
      "Assembled inside-out and turned — a technique borrowed from glove-making that leaves no visible seam.",
  },
  // Women's accessories
  {
    slug: "the-silk-carre",
    name: "The Silk Carré",
    price: 320,
    category: "womens-accessories",
    collection: "women",
    images: [u("photo-1469334031218-e382a71b716b"), u("photo-1487222477894-8943e31ef7b2")],
    colors: [
      { name: "Ivory", hex: "#ece5d8" },
      { name: "Bronze", hex: "#b78a56" },
    ],
    rating: 4.8,
    reviews: 210,
    description:
      "Ninety centimetres of twill silk, hand-rolled at the hem. Printed in Como from an original gouache painted in our studio.",
    materials: ["Mulberry silk twill", "Hand-rolled hem"],
    craftsmanship:
      "Each colour in the print is a separate screen. This carré uses eighteen.",
    featured: true,
  },
  {
    slug: "the-vermeil-cuff",
    name: "The Vermeil Cuff",
    price: 540,
    category: "womens-accessories",
    collection: "women",
    images: [u("photo-1515562141207-7a88fb7ce338"), u("photo-1611085583191-a3b181a88401")],
    colors: [{ name: "Gold", hex: "#c9a227" }],
    rating: 4.9,
    reviews: 67,
    description:
      "A seamless cuff in sterling silver plated with five microns of gold — twice the industry standard, so it ages rather than fades.",
    materials: ["Sterling silver core", "5-micron gold vermeil"],
    craftsmanship:
      "Forged from a single ingot and finished with a hand-applied satin brush.",
  },
  {
    slug: "the-leather-belt-slim",
    name: "The Slim Belt",
    price: 290,
    category: "womens-accessories",
    collection: "women",
    images: [u("photo-1553143820-6bb68bc34679"), u("photo-1624222247344-550fb60583dc")],
    colors: [
      { name: "Noir", hex: "#1a1a1a" },
      { name: "Cognac", hex: "#8b5a2b" },
    ],
    rating: 4.7,
    reviews: 93,
    description:
      "Two centimetres of bridle leather with a solid brass buckle cast from our archive die. Cut to your exact waist on request.",
    materials: ["English bridle leather", "Solid cast brass"],
    craftsmanship:
      "The buckle is tumbled for three days in ceramic media for an edge that feels decades old.",
  },
  // Fragrances
  {
    slug: "aurelle-eau-premiere",
    name: "Eau Première",
    price: 240,
    category: "fragrances",
    collection: "women",
    images: [u("photo-1541643600914-78b084683601"), u("photo-1594035910387-fea47794261f")],
    colors: [{ name: "100ml", hex: "#e8dcc8" }],
    rating: 4.9,
    reviews: 312,
    description:
      "Neroli, white fig and ambrette seed. The scent of linen drying in a Mediterranean courtyard — our first and still our quietest fragrance.",
    materials: ["Natural neroli absolute", "Fig accord", "Ambrette seed"],
    craftsmanship:
      "Macerated for eight weeks before bottling, twice the standard, for a deeper drydown.",
    featured: true,
  },
  {
    slug: "aurelle-nuit-fauve",
    name: "Nuit Fauve",
    price: 260,
    category: "fragrances",
    collection: "women",
    images: [u("photo-1523293182086-7651a899d37f"), u("photo-1592945403244-b3fbafd7f539")],
    colors: [{ name: "100ml", hex: "#3a2c1e" }],
    rating: 4.8,
    reviews: 189,
    description:
      "Smoked vetiver, iris butter and dark honey. Worn after sunset, remembered long after.",
    materials: ["Haitian vetiver", "Orris butter", "Honey absolute"],
    craftsmanship:
      "The iris in this composition rests six years between harvest and distillation.",
  },
  {
    slug: "aurelle-bois-dore",
    name: "Bois Doré",
    price: 250,
    category: "fragrances",
    collection: "women",
    images: [u("photo-1588405748880-12d1d2a59f75"), u("photo-1615634260167-c8cdede054de")],
    colors: [{ name: "100ml", hex: "#b78a56" }],
    rating: 4.7,
    reviews: 145,
    description:
      "Sandalwood, saffron and warm skin. A fragrance built around the exact moment gold light hits polished wood.",
    materials: ["Australian sandalwood", "Saffron threads", "Cashmeran"],
    craftsmanship:
      "Blended in numbered batches of two hundred bottles, each signed by the perfumer.",
  },
  // Wallets & bags (men)
  {
    slug: "the-voyager-holdall",
    name: "The Voyager Holdall",
    price: 2200,
    category: "wallets-bags",
    collection: "men",
    images: [u("photo-1553062407-98eeb64c6a62"), u("photo-1547949003-9792a18a2601")],
    colors: [
      { name: "Chestnut", hex: "#6b4226" },
      { name: "Noir", hex: "#1a1a1a" },
    ],
    rating: 4.9,
    reviews: 74,
    description:
      "A weekend bag sized precisely to the largest cabin allowance. Bridle leather body, canvas lining, brass feet — built for a lifetime of departures.",
    materials: ["English bridle leather", "Cotton twill lining", "Solid brass fittings"],
    craftsmanship:
      "The handles are wrapped, stitched and shaped by hand around a rolled leather core.",
    featured: true,
  },
  {
    slug: "the-cardholder-no4",
    name: "Cardholder N°4",
    price: 210,
    category: "wallets-bags",
    collection: "men",
    images: [u("photo-1627123424574-724758594e93"), u("photo-1606522754091-a3bbf9ad4cb3")],
    colors: [
      { name: "Noir", hex: "#1a1a1a" },
      { name: "Cognac", hex: "#8b5a2b" },
      { name: "Bronze", hex: "#b78a56" },
    ],
    rating: 4.8,
    reviews: 256,
    description:
      "Four pockets, six cards, zero excess. At nineteen grams it is the lightest object we make, and among the hardest to perfect.",
    materials: ["Box calfskin", "Waxed linen thread"],
    craftsmanship:
      "The leather is split to eight-tenths of a millimetre — thin enough to forget, strong enough to keep.",
    featured: true,
  },
  {
    slug: "the-attache-brief",
    name: "The Attaché",
    price: 1780,
    category: "wallets-bags",
    collection: "men",
    images: [u("photo-1548863227-3af567fc3b27"), u("photo-1590874103328-eac38a683ce7")],
    colors: [{ name: "Noir", hex: "#1a1a1a" }],
    rating: 4.8,
    reviews: 41,
    description:
      "A structured briefcase with a spring-frame mouth that opens flat and closes with a sound you will come to love.",
    materials: ["Structured calfskin", "Steel spring frame", "Microsuede lining"],
    craftsmanship:
      "The frame mechanism is the same design we used in 1987 — we have never found a better one.",
  },
  // Men's accessories
  {
    slug: "the-aviator-frame",
    name: "The Aviator Frame",
    price: 420,
    category: "mens-accessories",
    collection: "men",
    images: [u("photo-1511499767150-a48a237f0083"), u("photo-1572635196237-14b3f281503f")],
    colors: [
      { name: "Gold", hex: "#c9a227" },
      { name: "Gunmetal", hex: "#4a4a4a" },
    ],
    rating: 4.7,
    reviews: 118,
    description:
      "Hand-finished acetate and titanium, with lenses ground in Japan. Eight millimetres thick at the temple, feather-light on the face.",
    materials: ["Italian acetate", "Beta titanium", "Nylon-backed mineral lenses"],
    craftsmanship:
      "Each frame is tumbled in wood chips for four days before polishing.",
  },
  {
    slug: "the-bridle-belt",
    name: "The Bridle Belt",
    price: 310,
    category: "mens-accessories",
    collection: "men",
    images: [u("photo-1624222247344-550fb60583dc"), u("photo-1553143820-6bb68bc34679")],
    colors: [
      { name: "Chestnut", hex: "#6b4226" },
      { name: "Noir", hex: "#1a1a1a" },
    ],
    rating: 4.8,
    reviews: 167,
    description:
      "Three and a half millimetres of English bridle leather that will outlast the trousers it holds. Buckle in solid nickel-free brass.",
    materials: ["English bridle leather", "Solid brass buckle"],
    craftsmanship:
      "The keeper is stitched, not glued — a small detail that doubles its working life.",
  },
  {
    slug: "the-travel-tray",
    name: "The Travel Tray",
    price: 180,
    category: "mens-accessories",
    collection: "men",
    images: [u("photo-1606522754091-a3bbf9ad4cb3"), u("photo-1627123424574-724758594e93")],
    colors: [
      { name: "Cognac", hex: "#8b5a2b" },
      { name: "Noir", hex: "#1a1a1a" },
    ],
    rating: 4.6,
    reviews: 88,
    description:
      "A flat square of leather that snaps into a tray for keys, coins and the watch on this page. Unfolds flat for packing.",
    materials: ["Vegetable-tanned leather", "Brass snaps"],
    craftsmanship:
      "The corners are wet-moulded and dried on wooden forms carved in-house.",
  },
  // Watches
  {
    slug: "the-calibre-one",
    name: "The Calibre One",
    price: 4800,
    category: "watches",
    collection: "men",
    images: [u("photo-1523275335684-37898b6baf30"), u("photo-1522312346375-d1a52e2b99b3")],
    colors: [
      { name: "Steel", hex: "#b8b8b8" },
      { name: "Bronze", hex: "#b78a56" },
    ],
    rating: 5.0,
    reviews: 36,
    description:
      "Our flagship automatic. A 38.5mm brushed case, domed sapphire, and a movement regulated by hand across six positions. The watch this house was built to make.",
    materials: ["316L brushed steel", "Domed sapphire crystal", "Swiss automatic movement", "Bridle leather strap"],
    craftsmanship:
      "Seventy-two hours of assembly and regulation per piece. Each caseback is engraved with its movement number and the initials of its watchmaker.",
    featured: true,
  },
  {
    slug: "the-reserve-noir",
    name: "The Réserve Noir",
    price: 5400,
    category: "watches",
    collection: "men",
    images: [u("photo-1547996160-81dfa63595aa"), u("photo-1524805444758-089113d48a6d")],
    colors: [{ name: "Noir", hex: "#1a1a1a" }],
    rating: 4.9,
    reviews: 22,
    description:
      "A black-dialed dress watch with a 41-hour power reserve indicator at six. DLC-coated case, alligator strap, and a presence that ends conversations.",
    materials: ["DLC-coated steel", "Alligator strap", "Manual-wind movement"],
    craftsmanship:
      "The dial is lacquered in nine layers and polished between each one.",
  },
  {
    slug: "the-meridien-gmt",
    name: "The Méridien GMT",
    price: 5100,
    category: "watches",
    collection: "men",
    images: [u("photo-1508296695146-257a814070b4"), u("photo-1434056886845-dac89ffe9b56")],
    colors: [
      { name: "Steel", hex: "#b8b8b8" },
      { name: "Noir", hex: "#1a1a1a" },
    ],
    rating: 4.8,
    reviews: 29,
    description:
      "A dual-time automatic for people whose life spans meridians. The second hour hand is set independently, without stopping the movement.",
    materials: ["316L steel", "Ceramic bezel insert", "Swiss GMT movement"],
    craftsmanship:
      "The bezel action is tuned to 120 clicks with hand-fitted detent springs.",
  },
];

export const journal: JournalPost[] = [
  {
    slug: "the-hands-behind-the-hide",
    title: "The Hands Behind the Hide",
    excerpt:
      "Inside our Tuscan tannery, where leather takes eleven months to earn the AURELLE stamp.",
    date: "2026-05-14",
    readTime: "6 min",
    hero: u("photo-1473188588951-666fce8e7c68", 1600),
    category: "Craft",
    body: [
      "There is a smell to a working tannery that no photograph carries — oak bark, beeswax, and time. Our leather begins in a valley outside Florence, in pits that have been in continuous use since before the brand existed.",
      "Vegetable tanning is slow on purpose. Hides rest in progressively stronger bark liquors for months, absorbing tannins the way wood absorbs stain. The result is leather that scars, darkens and shines with use — a material that records its owner.",
      "We reject roughly forty percent of the hides we inspect. Not because they are bad leather, but because they are not our leather. The stamp on an AURELLE piece is a promise about the next thirty years, and it starts here, with a hand pressed flat against a wet hide, feeling for what the eye cannot see.",
    ],
  },
  {
    slug: "notes-on-a-flagship-movement",
    title: "Notes on a Flagship Movement",
    excerpt:
      "Why we spent four years developing the Calibre One instead of buying one off the shelf.",
    date: "2026-04-02",
    readTime: "8 min",
    hero: u("photo-1495856458515-0637185db551", 1600),
    category: "Watchmaking",
    body: [
      "The easy path was available. Dozens of respectable movements can be bought, cased and shipped inside a year. We took the other path, and it took four.",
      "A movement is an argument about time made in metal. Ours argues for legibility, serviceability and endurance: a balance running at a classical frequency, bridges that a watchmaker in 2070 will be able to disassemble with standard tools, and a rotor engraved with the meridian of our workshop.",
      "The Calibre One is regulated in six positions over three days. It leaves the bench running within four seconds a day. It could be made faster and cheaper, and it never will be.",
    ],
  },
  {
    slug: "the-case-for-fewer-things",
    title: "The Case for Fewer, Better Things",
    excerpt:
      "A wardrobe philosophy in three rules, from our creative director.",
    date: "2026-03-08",
    readTime: "5 min",
    hero: u("photo-1441986300917-64674bd600d8", 1600),
    category: "Philosophy",
    body: [
      "Rule one: buy the end of the search, not the beginning. Most purchases are placeholders for the thing we actually want. Wait, save, and buy the real one.",
      "Rule two: cost per decade, not cost per item. A bag used daily for twenty years costs less than the four bags it replaces — in money, and in mornings spent deciding.",
      "Rule three: everything visible should be repairable. Objects that can be repaired are objects someone expected you to keep. That expectation is the whole difference between luxury and expense.",
    ],
  },
  {
    slug: "grasse-in-late-september",
    title: "Grasse in Late September",
    excerpt:
      "Following the jasmine harvest that becomes Eau Première.",
    date: "2026-02-20",
    readTime: "7 min",
    hero: u("photo-1524504388940-b1c1722653e1", 1600),
    category: "Fragrance",
    body: [
      "Jasmine is picked before dawn, while the flower still holds its oil. By eight in the morning the fields outside Grasse are already finished, and the day's harvest — thousands of blossoms that together weigh less than a handbag — is on its way to the extractor.",
      "It takes roughly eight thousand hand-picked flowers to produce a single millilitre of jasmine absolute. When people ask why a fragrance costs what it costs, the honest answer is arithmetic.",
      "Our perfumer blends the year's absolute against a reference sample kept in cold storage since the first batch. Nature drifts; the scent does not.",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "The Margaux is the first bag I've owned that looks better at year three than it did in the box.",
    author: "Elena Marchetti",
    role: "Creative Director, Milan",
  },
  {
    quote:
      "I've handled watches at five times the price with half the finishing. The Calibre One is absurd value for the work in it.",
    author: "James Okonkwo",
    role: "Watch Collector, London",
  },
  {
    quote:
      "AURELLE understands that restraint is the hardest thing to design. Nothing here is shouting.",
    author: "Claire Dubois",
    role: "Fashion Editor, Paris",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getPost = (slug: string) => journal.find((p) => p.slug === slug);
export const productsByCategory = (slug: string) =>
  products.filter((p) => p.category === slug);
export const featuredProducts = () => products.filter((p) => p.featured);
export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
