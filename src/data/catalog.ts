// Illustrative sample catalogue. Prices, specifications and product details
// are placeholders for COMMODVS to confirm before any commercial launch.
// Main line sits in the $300 to $1,500 accessible luxury band. Imperial sits
// clearly above it. Product IDs are preserved for cart compatibility.
import polo from "@/assets/p-polo.jpg";
import oxford from "@/assets/p-oxford.jpg";
import knit from "@/assets/p-knit.jpg";
import trouser from "@/assets/p-trouser.jpg";
import overcoat from "@/assets/p-overcoat.jpg";
import blazer from "@/assets/p-blazer.jpg";
import crewneck from "@/assets/p-crewneck.jpg";
import weekender from "@/assets/p-weekender.jpg";
import tPolo from "@/assets/t-polo.jpg";
import tTailoring from "@/assets/t-tailoring.jpg";
import tKnit from "@/assets/t-knit.jpg";
import tOuterwear from "@/assets/t-outerwear.jpg";
import tCashmere from "@/assets/t-cashmere.jpg";
import tLeather from "@/assets/t-leather.jpg";
import heroHouse from "@/assets/season.jpg";
import heroImperial from "@/assets/hero-imperial.jpg";

export type CollectionId = "house" | "imperial";
export type Gender = "women" | "men" | "unisex";

export interface Colour {
  name: string;
  swatch: string;
}
export interface Product {
  id: string;
  name: string;
  price: number; // CAD, illustrative
  collection: CollectionId;
  category: string;
  gender: Gender;
  description: string;
  /** Illustrative technical standard, to be confirmed with real testing. */
  spec?: string;
  images: string[];
  imageAlt: string;
  sizes: string[];
  colours: Colour[];
  inventory: number | null;
  labels?: ("New" | "Imperial")[];
  isNew?: boolean;
}

const house: Product[] = [
  {
    id: "cl-column-coat",
    name: "The Column Coat",
    price: 1250,
    collection: "house",
    category: "outerwear",
    gender: "women",
    description:
      "A floor-skimming architectural coat with a high collar and a clean, unbroken line. Cut to sit over tailoring or evening wear, with no patch and no visible logo. The silhouette does the speaking.",
    spec: "Illustrative standard: windproof membrane, rated to -25°C, concealed vents for heated interiors.",
    images: [tOuterwear, overcoat],
    imageAlt: "Woman wearing the long dark Column Coat with a high collar",
    sizes: ["XS", "S", "M", "L"],
    colours: [
      { name: "Charcoal", swatch: "#2f2f2f" },
      { name: "Camel", swatch: "#b88a5a" },
    ],
    inventory: null,
    labels: ["New"],
    isNew: true,
  },
  {
    id: "cl-atelier-overcoat",
    name: "The Atelier Overcoat",
    price: 1350,
    collection: "house",
    category: "outerwear",
    gender: "men",
    description:
      "A long overcoat cut like a blazer and built like equipment. Structured shoulder, generous lapel, room for a suit beneath. True luxury craft without the heritage markup.",
    spec: "Illustrative standard: windproof membrane, rated to -20°C, breathable back vent for the subway commute.",
    images: [heroImperial, blazer],
    imageAlt: "Man wearing the long camel Atelier Overcoat over a suit",
    sizes: ["38", "40", "42", "44", "46"],
    colours: [
      { name: "Camel", swatch: "#b88a5a" },
      { name: "Charcoal", swatch: "#363636" },
    ],
    inventory: null,
    labels: ["New"],
    isNew: true,
  },
  {
    id: "cl-belted-storm-coat",
    name: "The Belted Storm Coat",
    price: 980,
    collection: "house",
    category: "outerwear",
    gender: "women",
    description:
      "A belted trans-seasonal coat for wet cold and changing weather. Tailored through the waist, sealed against wind, and quiet in every detail.",
    spec: "Illustrative standard: water resistant shell, rated to -10°C, vented lining for temperature swings.",
    images: [heroHouse, overcoat],
    imageAlt: "Woman and man wearing long COMMODVS coats by the winter sea",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Stone", swatch: "#c9bba3" },
      { name: "Black", swatch: "#151515" },
    ],
    inventory: null,
    isNew: true,
  },
  {
    id: "cl-tailored-shell",
    name: "The Tailored Shell",
    price: 890,
    collection: "house",
    category: "outerwear",
    gender: "men",
    description:
      "A blazer-like shell for the months between seasons. Architectural lines, technical cloth, and enough structure to wear over a shirt and tie or a knit.",
    spec: "Illustrative standard: windproof, water resistant, breathable vents for heated transit.",
    images: [tTailoring, blazer],
    imageAlt: "Man wearing a tailored COMMODVS jacket with trousers",
    sizes: ["S", "M", "L", "XL"],
    colours: [
      { name: "Grey", swatch: "#8a8a86" },
      { name: "Navy", swatch: "#1d2333" },
    ],
    inventory: null,
    isNew: true,
  },
  {
    id: "cl-fine-gauge-knit",
    name: "The Fine-Gauge Knit",
    price: 480,
    collection: "house",
    category: "knitwear",
    gender: "women",
    description:
      "A fine knit made to layer under a coat without bulk. Soft against the skin, clean at the collar, and cut with the same discipline as the outerwear above it.",
    images: [knit, tKnit],
    imageAlt: "Cream fine-gauge COMMODVS knitwear",
    sizes: ["XS", "S", "M", "L"],
    colours: [
      { name: "Oatmeal", swatch: "#d9cbb4" },
      { name: "Ivory", swatch: "#f2ede2" },
      { name: "Charcoal", swatch: "#3b3b3b" },
    ],
    inventory: null,
    labels: ["New"],
    isNew: true,
  },
  {
    id: "cl-everyday-trouser",
    name: "The Tailored Trouser",
    price: 420,
    collection: "house",
    category: "tailoring",
    gender: "women",
    description:
      "A pleated, straight-leg trouser with a clean drape. Part of the layering wardrobe the coats were designed to be worn over.",
    images: [trouser, tTailoring],
    imageAlt: "Stone tailored COMMODVS trousers",
    sizes: ["24", "26", "28", "30", "32"],
    colours: [
      { name: "Stone", swatch: "#c9bba3" },
      { name: "Charcoal", swatch: "#3b3b3b" },
    ],
    inventory: null,
  },
  {
    id: "cl-signature-polo",
    name: "The Signature Polo",
    price: 340,
    collection: "house",
    category: "polo",
    gender: "men",
    description:
      "A structured polo with a firm collar and a considered fit. No crest, no patch, nothing to announce itself but the cut.",
    images: [polo, tPolo],
    imageAlt: "Navy COMMODVS signature polo shirt",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Navy", swatch: "#1f2a44" },
      { name: "White", swatch: "#f4f2ec" },
      { name: "Stone", swatch: "#d8d1c5" },
    ],
    inventory: null,
    labels: ["New"],
    isNew: true,
  },
  {
    id: "cl-oxford-shirt",
    name: "The Oxford Shirt",
    price: 360,
    collection: "house",
    category: "shirts",
    gender: "men",
    description:
      "A button-down Oxford cut to move between the office, the evening, and the coat thrown over both.",
    images: [oxford, tTailoring],
    imageAlt: "COMMODVS Oxford shirt",
    sizes: ["S", "M", "L", "XL"],
    colours: [
      { name: "White", swatch: "#f7f7f5" },
      { name: "Pale Blue", swatch: "#c9d6e4" },
    ],
    inventory: null,
  },
  {
    id: "cl-chunky-crew-sweater",
    name: "The Chunky Crew Sweater",
    price: 560,
    collection: "house",
    category: "knitwear",
    gender: "women",
    description:
      "A heavyweight crew sweater made for cold days and colder evenings. Thick enough to wear on its own when the air turns, clean enough to sit under a long coat.",
    spec: "Illustrative standard: dense heavyweight knit, ribbed collar and cuffs, made to layer without bulk at the shoulder.",
    images: [knit, tKnit],
    imageAlt: "Cream heavyweight COMMODVS crew sweater",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Oatmeal", swatch: "#d9cbb4" },
      { name: "Charcoal", swatch: "#3b3b3b" },
    ],
    inventory: null,
    labels: ["New"],
    isNew: true,
  },
  {
    id: "cl-thermal-roll-neck",
    name: "The Thermal Roll Neck",
    price: 520,
    collection: "house",
    category: "knitwear",
    gender: "men",
    description:
      "A close, warm roll neck for the layer closest to the cold. Worn under an overcoat in deep winter, or on its own when it is only chilly.",
    spec: "Illustrative standard: thermal knit structure, close rib at the collar, breathable through heated interiors.",
    images: [crewneck, tCashmere],
    imageAlt: "Man wearing a warm COMMODVS roll neck sweater",
    sizes: ["S", "M", "L", "XL"],
    colours: [
      { name: "Chocolate", swatch: "#4a3326" },
      { name: "Black", swatch: "#151515" },
    ],
    inventory: null,
    labels: ["New"],
    isNew: true,
  },
  {
    id: "cl-heavyweight-hoodie",
    name: "The Heavyweight Hoodie",
    price: 450,
    collection: "house",
    category: "hoodies",
    gender: "unisex",
    description:
      "A structured heavyweight hoodie with the discipline of the coats above it. No graphic, no loud logo, just weight, warmth and a clean line.",
    spec: "Illustrative standard: heavyweight brushed fleece, double-layer hood, ribbed side gussets for movement.",
    images: [tKnit, knit],
    imageAlt: "COMMODVS heavyweight layered knit worn in cold weather",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Stone", swatch: "#d8d1c5" },
      { name: "Charcoal", swatch: "#3b3b3b" },
      { name: "Navy", swatch: "#1f2a44" },
    ],
    inventory: null,
    labels: ["New"],
    isNew: true,
  },
  {
    id: "cl-wool-trouser",
    name: "The Wool Trouser",
    price: 460,
    collection: "house",
    category: "tailoring",
    gender: "men",
    description:
      "A warm wool trouser cut with a clean drape, made to be worn under long outerwear through the cold months.",
    images: [trouser, tTailoring],
    imageAlt: "Stone COMMODVS wool trousers",
    sizes: ["30", "32", "34", "36", "38"],
    colours: [
      { name: "Stone", swatch: "#c9bba3" },
      { name: "Charcoal", swatch: "#3b3b3b" },
    ],
    inventory: null,
    isNew: true,
  },
  {
    id: "cl-winter-boot",
    name: "The Winter Boot",
    price: 890,
    collection: "house",
    category: "footwear",
    gender: "women",
    description:
      "A tall, clean-lined winter boot made to finish the long coat. Quiet hardware, a considered sole, and warmth where the cold gets in first.",
    spec: "Illustrative standard: insulated lining, water resistant leather, high-traction outsole for icy pavement.",
    images: [tLeather, weekender],
    imageAlt: "COMMODVS leather goods in espresso tones",
    sizes: ["36", "37", "38", "39", "40", "41"],
    colours: [
      { name: "Espresso", swatch: "#3e2a1f" },
      { name: "Black", swatch: "#151515" },
    ],
    inventory: null,
    labels: ["New"],
    isNew: true,
  },
  {
    id: "cl-chelsea-boot",
    name: "The Chelsea Boot",
    price: 790,
    collection: "house",
    category: "footwear",
    gender: "men",
    description:
      "A sharp Chelsea boot cut to sit under tailored trousers and long overcoats alike. Built for wet pavement and cold platforms.",
    spec: "Illustrative standard: water resistant leather, insulated footbed, high-traction outsole.",
    images: [tLeather, tTailoring],
    imageAlt: "COMMODVS leather and tailoring in dark tones",
    sizes: ["40", "41", "42", "43", "44", "45", "46"],
    colours: [
      { name: "Black", swatch: "#151515" },
      { name: "Espresso", swatch: "#3e2a1f" },
    ],
    inventory: null,
    labels: ["New"],
    isNew: true,
  },
  {
    id: "cl-court-sneaker",
    name: "The Court Sneaker",
    price: 450,
    collection: "house",
    category: "footwear",
    gender: "unisex",
    description:
      "A minimal court sneaker in full-grain leather. No branding on the outside, made to work with tailoring as easily as with a hoodie.",
    images: [tTailoring, tLeather],
    imageAlt: "COMMODVS tailoring worn with minimal footwear",
    sizes: ["36", "38", "40", "42", "44", "46"],
    colours: [
      { name: "White", swatch: "#f4f2ec" },
      { name: "Stone", swatch: "#d8d1c5" },
    ],
    inventory: null,
    isNew: true,
  },
];

const imperial: Product[] = [
  {
    id: "im-cashmere-overcoat",
    name: "The Imperial Cashmere Overcoat",
    price: 3900,
    collection: "imperial",
    category: "outerwear",
    gender: "women",
    description:
      "Imperial is where the house is extra creative. A sculptural cashmere overcoat, belted and floor-skimming, made in small numbers and priced for what it is.",
    spec: "Illustrative standard: double-faced cashmere, hand-finished seams, made to order sizing on request.",
    images: [overcoat, tOuterwear],
    imageAlt: "Camel Imperial cashmere overcoat with a belt",
    sizes: ["XS", "S", "M", "L"],
    colours: [
      { name: "Camel", swatch: "#b88a5a" },
      { name: "Charcoal", swatch: "#2f2f2f" },
    ],
    inventory: null,
    labels: ["Imperial"],
    isNew: true,
  },
  {
    id: "im-double-breasted-blazer",
    name: "The Imperial Double-Breasted Blazer",
    price: 2450,
    collection: "imperial",
    category: "tailoring",
    gender: "men",
    description:
      "A peak-lapel, double-breasted blazer with a strong, ceremonial silhouette. Imperial tailoring, without restraint and without apology.",
    images: [blazer, heroImperial],
    imageAlt: "Charcoal Imperial double-breasted blazer",
    sizes: ["38", "40", "42", "44", "46"],
    colours: [
      { name: "Charcoal", swatch: "#363636" },
      { name: "Navy", swatch: "#1d2333" },
    ],
    inventory: null,
    labels: ["Imperial"],
  },
  {
    id: "im-cashmere-crewneck",
    name: "The Imperial Cashmere Roll Neck",
    price: 1850,
    collection: "imperial",
    category: "cashmere",
    gender: "men",
    description:
      "Dense cashmere with a close rib at the collar, cuffs and hem. An Imperial staple, made to be kept.",
    images: [tCashmere, crewneck],
    imageAlt: "Man wearing a brown Imperial cashmere roll neck",
    sizes: ["S", "M", "L", "XL"],
    colours: [
      { name: "Chocolate", swatch: "#4a3326" },
      { name: "Camel", swatch: "#b88a5a" },
      { name: "Black", swatch: "#151515" },
    ],
    inventory: null,
    labels: ["Imperial"],
    isNew: true,
  },
  {
    id: "im-leather-weekender",
    name: "The Imperial Leather Weekender",
    price: 2650,
    collection: "imperial",
    category: "leather",
    gender: "unisex",
    description:
      "A structured weekender in Italian leather with rolled handles and a detachable strap. Carried, not advertised.",
    images: [weekender, tLeather],
    imageAlt: "Espresso Imperial leather weekender bag",
    sizes: ["One Size"],
    colours: [{ name: "Espresso", swatch: "#3e2a1f" }],
    inventory: null,
    labels: ["Imperial"],
  },
];

export const catalog: Record<CollectionId, Product[]> = { house, imperial };
export const allProducts: Product[] = [...house, ...imperial];
export const getProduct = (id: string) => allProducts.find((p) => p.id === id);

export interface CollectionContent {
  id: CollectionId;
  title: string;
  headline: string;
  copy: string;
  primaryCta: { label: string; slug: string };
  heroImage: string;
  heroAlt: string;
  tiles: { title: string; slug: string; image: string; alt: string }[];
}

export const collections: Record<CollectionId, CollectionContent> = {
  house: {
    id: "house",
    title: "COMMODVS",
    headline: "Tailored for sub-zero.",
    copy: "Architectural outerwear with hyper-technical standards, cut to work over a suit or evening wear. No arm patch. No bulky logo. The cut is the logo.",
    primaryCta: { label: "Discover Outerwear", slug: "outerwear" },
    heroImage: heroHouse,
    heroAlt: "Woman and man wearing long COMMODVS coats by the winter sea",
    tiles: [
      {
        title: "Women's Outerwear",
        slug: "women-outerwear",
        image: tOuterwear,
        alt: "Woman wearing a long dark COMMODVS coat",
      },
      {
        title: "Men's Outerwear",
        slug: "men-outerwear",
        image: heroImperial,
        alt: "Man wearing a long camel COMMODVS overcoat over a suit",
      },
      {
        title: "The Layering Wardrobe",
        slug: "layering",
        image: tKnit,
        alt: "Woman wearing cream COMMODVS knitwear",
      },
    ],
  },
  imperial: {
    id: "imperial",
    title: "COMMODVS Imperial",
    headline: "The house, without restraint.",
    copy: "Imperial is the ultra-luxury branch of COMMODVS. A different experience, where the house is extra creative and the price reflects it.",
    primaryCta: { label: "Enter Imperial", slug: "imperial" },
    heroImage: heroImperial,
    heroAlt: "Man wearing a long camel Imperial overcoat in a marble hall",
    tiles: [
      {
        title: "Imperial Outerwear",
        slug: "imperial-outerwear",
        image: tOuterwear,
        alt: "Woman wearing a sculptural dark Imperial coat",
      },
      {
        title: "Fine Cashmere",
        slug: "cashmere",
        image: tCashmere,
        alt: "Man wearing a brown Imperial cashmere roll neck",
      },
      {
        title: "Leather Goods",
        slug: "leather",
        image: tLeather,
        alt: "Imperial leather goods",
      },
    ],
  },
};

export interface ShopPage {
  title: string;
  eyebrow: string;
  intro: string;
  filter: (p: Product) => boolean;
}

const main = (p: Product) => p.collection === "house";
const imp = (p: Product) => p.collection === "imperial";

// Shop destinations. Imperial is reached only through Imperial destinations;
// gender and category pages show the main line only.
export const shopPages: Record<string, ShopPage> = {
  "new-in": {
    title: "New In",
    eyebrow: "The House of COMMODVS",
    intro:
      "The newest silhouettes from the main line. Signature outerwear first, then the wardrobe worn underneath.",
    filter: (p) => main(p) && Boolean(p.isNew),
  },
  women: {
    title: "Women",
    eyebrow: "COMMODVS",
    intro:
      "Architectural coats and the layering wardrobe beneath them. Accessible luxury, made special.",
    filter: (p) => main(p) && (p.gender === "women" || p.gender === "unisex"),
  },
  men: {
    title: "Men",
    eyebrow: "COMMODVS",
    intro:
      "Blazer-like outerwear with technical standards, and the shirts and knits designed to sit under it.",
    filter: (p) => main(p) && (p.gender === "men" || p.gender === "unisex"),
  },
  outerwear: {
    title: "Signature Outerwear",
    eyebrow: "Tailored for Sub-Zero",
    intro:
      "Windproof membranes, sub-zero ratings and breathable vents for the subway commute, cut like tailoring. No patch, no bulky logo.",
    filter: (p) => main(p) && p.category === "outerwear",
  },
  "women-outerwear": {
    title: "Women's Outerwear",
    eyebrow: "Signature Outerwear",
    intro: "Long, architectural coats that work over tailoring and evening wear alike.",
    filter: (p) => main(p) && p.category === "outerwear" && p.gender === "women",
  },
  "men-outerwear": {
    title: "Men's Outerwear",
    eyebrow: "Signature Outerwear",
    intro: "Overcoats and shells cut like blazers, built to a technical standard.",
    filter: (p) => main(p) && p.category === "outerwear" && p.gender === "men",
  },
  layering: {
    title: "The Layering Wardrobe",
    eyebrow: "Worn Underneath",
    intro: "Knitwear, tailoring and shirting designed to sit under the coats without bulk.",
    filter: (p) => main(p) && p.category !== "outerwear" && p.category !== "footwear",
  },
  knitwear: {
    title: "Knitwear",
    eyebrow: "The Layering Wardrobe",
    intro: "Fine knits with the same discipline as the outerwear above them.",
    filter: (p) => main(p) && p.category === "knitwear",
  },
  tailoring: {
    title: "Tailoring",
    eyebrow: "The Layering Wardrobe",
    intro: "Tailored pieces cut to be worn under architectural outerwear.",
    filter: (p) => main(p) && p.category === "tailoring",
  },
  shirts: {
    title: "Shirts and Polos",
    eyebrow: "The Layering Wardrobe",
    intro: "Shirting with structure and restraint. Nothing to announce itself but the cut.",
    filter: (p) => main(p) && (p.category === "shirts" || p.category === "polo"),
  },
  "ready-to-wear": {
    title: "Ready to Wear",
    eyebrow: "Layers, Looking Cool and Feeling Warm",
    intro:
      "Sweaters, hoodies, thick tops and trousers made for chilly days, worn under the coats or on their own. The outerwear approach, applied to everything underneath.",
    filter: (p) =>
      main(p) && ["knitwear", "hoodies", "tailoring", "shirts", "polo"].includes(p.category),
  },
  "women-ready-to-wear": {
    title: "Women's Ready to Wear",
    eyebrow: "Ready to Wear",
    intro: "Heavyweight knits, hoodies and trousers for cold days, cut to layer under long coats.",
    filter: (p) =>
      main(p) &&
      ["knitwear", "hoodies", "tailoring", "shirts", "polo"].includes(p.category) &&
      (p.gender === "women" || p.gender === "unisex"),
  },
  "men-ready-to-wear": {
    title: "Men's Ready to Wear",
    eyebrow: "Ready to Wear",
    intro: "Thermal knits, hoodies, shirting and wool trousers, made to sit under architectural outerwear.",
    filter: (p) =>
      main(p) &&
      ["knitwear", "hoodies", "tailoring", "shirts", "polo"].includes(p.category) &&
      (p.gender === "men" || p.gender === "unisex"),
  },
  sweaters: {
    title: "Sweaters",
    eyebrow: "Ready to Wear",
    intro: "Thick, warm sweaters for when it is still chilly outside. Heavyweight knits with a clean line.",
    filter: (p) => main(p) && p.category === "knitwear",
  },
  hoodies: {
    title: "Hoodies",
    eyebrow: "Ready to Wear",
    intro: "Heavyweight hoodies with no graphic and no loud logo. Weight, warmth and structure.",
    filter: (p) => main(p) && p.category === "hoodies",
  },
  trousers: {
    title: "Trousers",
    eyebrow: "Ready to Wear",
    intro: "Warm tailored trousers cut to be worn under long outerwear through the cold months.",
    filter: (p) => main(p) && p.category === "tailoring",
  },
  footwear: {
    title: "Footwear",
    eyebrow: "COMMODVS",
    intro:
      "Boots and sneakers made to finish the long coat. Quiet on the outside, built for cold pavement.",
    filter: (p) => main(p) && p.category === "footwear",
  },
  "women-footwear": {
    title: "Women's Footwear",
    eyebrow: "Footwear",
    intro: "Winter boots and court sneakers, made to work with long coats and tailored trousers.",
    filter: (p) =>
      main(p) && p.category === "footwear" && (p.gender === "women" || p.gender === "unisex"),
  },
  "men-footwear": {
    title: "Men's Footwear",
    eyebrow: "Footwear",
    intro: "Chelsea boots and court sneakers for wet pavement, cold platforms and long coats.",
    filter: (p) =>
      main(p) && p.category === "footwear" && (p.gender === "men" || p.gender === "unisex"),
  },
  boots: {
    title: "Boots",
    eyebrow: "Footwear",
    intro: "Insulated, clean-lined boots for icy pavement and sub-zero streets.",
    filter: (p) => main(p) && p.category === "footwear" && p.name.toLowerCase().includes("boot"),
  },
  sneakers: {
    title: "Sneakers",
    eyebrow: "Footwear",
    intro: "Minimal leather sneakers with no branding on the outside.",
    filter: (p) => main(p) && p.category === "footwear" && p.name.toLowerCase().includes("sneaker"),
  },
  house: {
    title: "The Collection",
    eyebrow: "COMMODVS",
    intro:
      "The main line in full. Accessible luxury from $300 to $1,500, without the heritage markup.",
    filter: main,
  },
  imperial: {
    title: "COMMODVS Imperial",
    eyebrow: "The Ultra-Luxury Branch",
    intro: "A different experience. Extra creative, very expensive, and priced for what it is.",
    filter: imp,
  },
  "imperial-outerwear": {
    title: "Imperial Outerwear",
    eyebrow: "COMMODVS Imperial",
    intro: "Sculptural coats from the ultra-luxury branch of the house.",
    filter: (p) => imp(p) && p.category === "outerwear",
  },
  "imperial-tailoring": {
    title: "Imperial Tailoring",
    eyebrow: "COMMODVS Imperial",
    intro: "Ceremonial tailoring, without restraint.",
    filter: (p) => imp(p) && p.category === "tailoring",
  },
  cashmere: {
    title: "Fine Cashmere",
    eyebrow: "COMMODVS Imperial",
    intro: "Dense cashmere, made to be kept.",
    filter: (p) => imp(p) && p.category === "cashmere",
  },
  leather: {
    title: "Leather Goods",
    eyebrow: "COMMODVS Imperial",
    intro: "Italian leather, carried not advertised.",
    filter: (p) => imp(p) && p.category === "leather",
  },
};

// Legacy bookmarks keep working.
shopPages["new-arrivals"] = shopPages["new-in"]!;
shopPages["classic"] = shopPages["house"]!;
shopPages["accessories"] = shopPages["leather"]!;
shopPages["polo"] = shopPages["shirts"]!;

export const formatCAD = (n: number) =>
  new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(n);

const synonyms: Record<string, string[]> = {
  outerwear: ["coat", "coats", "overcoat", "jacket", "shell", "winter"],
  knitwear: ["knit", "sweater", "crewneck"],
  cashmere: ["knit", "sweater", "roll", "neck"],
  tailoring: ["trouser", "trousers", "suit"],
  shirts: ["shirt", "oxford"],
  polo: ["shirt"],
  leather: ["bag", "weekender", "travel"],
  hoodies: ["hoodie", "sweatshirt", "fleece"],
  footwear: ["shoes", "shoe", "boots", "boot", "sneakers", "sneaker"],
  women: ["woman", "womens"],
  men: ["man", "mens"],
  house: ["commodvs", "main"],
  imperial: ["luxury", "ultra"],
};

function productTokens(p: Product): Set<string> {
  const words = [
    p.name,
    p.category,
    p.collection,
    p.gender,
    p.description,
    p.spec ?? "",
    ...p.colours.map((c) => c.name),
    ...(synonyms[p.category] ?? []),
    ...(synonyms[p.gender] ?? []),
    ...(synonyms[p.collection] ?? []),
  ]
    .join(" ")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return new Set(words);
}

/**
 * Token search: every query word must match a whole product token or the
 * start of one. "men" therefore never matches "women", and multi-word
 * queries narrow instead of widening.
 */
export function searchCatalog(q: string): Product[] {
  const terms = q
    .trim()
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  if (!terms.length) return [];
  return allProducts.filter((p) => {
    const tokens = productTokens(p);
    return terms.every((term) =>
      [...tokens].some((token) => token === term || token.startsWith(term)),
    );
  });
}
