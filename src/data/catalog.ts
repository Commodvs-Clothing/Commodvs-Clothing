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
      "A pleated, straight-leg trouser with a clean drape. Cut with substance, to be worn with everything from a heavyweight tee to a long coat.",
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
      "A heavyweight crew sweater with real substance. Thick, structured and made to be kept, worn on its own or under a long coat in any season.",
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
      "A close, substantial roll neck with the weight the house is known for. Worn under an overcoat, or on its own whenever the day calls for it.",
    spec: "Illustrative standard: dense knit structure, close rib at the collar, breathable enough for all-day wear.",
    images: [crewneck, tCashmere],
    imageAlt: "Man wearing a substantial COMMODVS roll neck sweater",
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
      "A structured heavyweight hoodie with the discipline of the coats above it. No graphic, no loud logo, just weight, quality and a clean line, in every season.",
    spec: "Illustrative standard: heavyweight brushed fleece, double-layer hood, ribbed side gussets for movement.",
    images: [tKnit, knit],
    imageAlt: "COMMODVS heavyweight layered knit",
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
      "A substantial wool trouser cut with a clean drape, made to be worn with everything from a heavyweight tee to a long overcoat.",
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
    name: "The Leather Boot",
    price: 890,
    collection: "house",
    category: "shoes",
    gender: "women",
    description:
      "A tall, clean-lined leather boot made to finish the long coat, in any weather. Quiet hardware and a considered sole.",
    spec: "Illustrative standard: full-grain water resistant leather, cushioned footbed, high-traction outsole for all weather.",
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
    category: "shoes",
    gender: "men",
    description:
      "A sharp Chelsea boot cut to sit under tailored trousers and long overcoats alike. Built for all weather, all year.",
    spec: "Illustrative standard: water resistant leather, cushioned footbed, high-traction outsole.",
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
    category: "shoes",
    gender: "unisex",
    description:
      "A minimal court sneaker in thick full-grain leather. No branding on the outside, made to work with tailoring as easily as with a hoodie, in every season.",
    images: [tTailoring, tLeather],
    imageAlt: "COMMODVS tailoring worn with minimal shoes",
    sizes: ["36", "38", "40", "42", "44", "46"],
    colours: [
      { name: "White", swatch: "#f4f2ec" },
      { name: "Stone", swatch: "#d8d1c5" },
    ],
    inventory: null,
    isNew: true,
  },
  {
    id: "cl-heavyweight-tee",
    name: "The Heavyweight T-Shirt",
    price: 320,
    collection: "house",
    category: "tshirts",
    gender: "unisex",
    description:
      "A regular black short-sleeve t-shirt, loose and thick, with a subtle COMMODVS shade mark on the chest. No loud logo, just heavyweight cotton with real substance, for every season.",
    spec: "Illustrative standard: heavyweight cotton jersey, loose cut, ribbed collar that keeps its shape.",
    images: [tPolo, polo],
    imageAlt: "COMMODVS heavyweight t-shirt in dark tones",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Black", swatch: "#151515" },
      { name: "White", swatch: "#f4f2ec" },
      { name: "Stone", swatch: "#d8d1c5" },
    ],
    inventory: null,
    labels: ["New"],
    isNew: true,
  },
  {
    id: "cl-leather-loafer",
    name: "The Leather Loafer",
    price: 620,
    collection: "house",
    category: "shoes",
    gender: "unisex",
    description:
      "A clean leather loafer with a substantial sole and no visible branding. Dressed up with tailoring or down with a heavyweight tee, in any season.",
    spec: "Illustrative standard: full-grain leather, cushioned footbed, all-weather outsole.",
    images: [tLeather, tTailoring],
    imageAlt: "COMMODVS leather goods in espresso tones",
    sizes: ["36", "38", "40", "42", "44", "46"],
    colours: [
      { name: "Black", swatch: "#151515" },
      { name: "Espresso", swatch: "#3e2a1f" },
    ],
    inventory: null,
    labels: ["New"],
    isNew: true,
  },
  {
    id: "cl-runner",
    name: "The Runner",
    price: 480,
    collection: "house",
    category: "shoes",
    gender: "unisex",
    description:
      "An all-weather runner with a thick, cushioned sole and a quiet upper. Built for the city, every day of the year.",
    spec: "Illustrative standard: breathable technical upper, cushioned midsole, high-traction outsole.",
    images: [tTailoring, tLeather],
    imageAlt: "COMMODVS tailoring worn with minimal shoes",
    sizes: ["36", "38", "40", "42", "44", "46"],
    colours: [
      { name: "Stone", swatch: "#d8d1c5" },
      { name: "Black", swatch: "#151515" },
    ],
    inventory: null,
    isNew: true,
  },
  {
    id: "cl-knit-dress", name: "The Knit Dress", price: 680, collection: "house",
    category: "dresses", gender: "women",
    description: "A dense knit dress with a clean, architectural line. Thick, quality and made to be worn under a long coat or on its own.",
    images: [tKnit, knit], imageAlt: "Woman wearing cream COMMODVS knitwear",
    sizes: ["XS", "S", "M", "L"],
    colours: [{ name: "Oatmeal", swatch: "#d9cbb4" }, { name: "Black", swatch: "#151515" }],
    inventory: null, labels: ["New"], isNew: true,
  },
  {
    id: "cl-women-denim", name: "The Straight Denim", price: 420, collection: "house",
    category: "denim", gender: "women",
    description: "Heavyweight straight-leg denim with a clean finish and no loud branding. Built with weight, for every season.",
    images: [trouser, tTailoring], imageAlt: "COMMODVS tailored trousers in stone",
    sizes: ["24", "26", "28", "30", "32"],
    colours: [{ name: "Indigo", swatch: "#26324a" }, { name: "Black", swatch: "#151515" }],
    inventory: null, labels: ["New"], isNew: true,
  },
  {
    id: "cl-pleated-skirt", name: "The Pleated Skirt", price: 480, collection: "house",
    category: "skirts", gender: "women",
    description: "A substantial pleated skirt that holds its line, cut to sit under knitwear and long coats alike.",
    images: [tTailoring, trouser], imageAlt: "COMMODVS tailoring in stone tones",
    sizes: ["XS", "S", "M", "L"],
    colours: [{ name: "Stone", swatch: "#c9bba3" }, { name: "Charcoal", swatch: "#3b3b3b" }],
    inventory: null, isNew: true,
  },
  {
    id: "cl-swim-one-piece", name: "The Sculpted Swimsuit", price: 340, collection: "house",
    category: "swimwear", gender: "women",
    description: "A sculpted one-piece in dense, quality fabric with a quiet finish. No loud logo, just a clean line.",
    images: [tKnit, knit], imageAlt: "Woman wearing cream COMMODVS knitwear",
    sizes: ["XS", "S", "M", "L"],
    colours: [{ name: "Black", swatch: "#151515" }, { name: "Stone", swatch: "#d8d1c5" }],
    inventory: null, labels: ["New"], isNew: true,
  },
  {
    id: "cl-women-shirt", name: "The Poplin Shirt", price: 380, collection: "house",
    category: "shirts", gender: "women",
    description: "A crisp poplin shirt with structure and substance, cut to layer under knitwear and coats.",
    images: [oxford, tTailoring], imageAlt: "COMMODVS shirt in pale tones",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [{ name: "White", swatch: "#f7f7f5" }, { name: "Pale Blue", swatch: "#c9d6e4" }],
    inventory: null, isNew: true,
  },
  {
    id: "cl-tailored-shorts", name: "The Tailored Shorts", price: 340, collection: "house",
    category: "shorts", gender: "women",
    description: "Tailored shorts in a substantial cloth, with the same clean line as the trousers.",
    images: [trouser, tTailoring], imageAlt: "COMMODVS tailored trousers in stone",
    sizes: ["24", "26", "28", "30", "32"],
    colours: [{ name: "Stone", swatch: "#c9bba3" }, { name: "Black", swatch: "#151515" }],
    inventory: null, isNew: true,
  },
  {
    id: "cl-cropped-jacket", name: "The Cropped Jacket", price: 890, collection: "house",
    category: "outerwear", gender: "women",
    description: "A cropped architectural jacket with a structured shoulder. Outerwear discipline, cut for every season.",
    spec: "Illustrative standard: windproof cloth, breathable lining for heated interiors.",
    images: [tOuterwear, blazer], imageAlt: "Woman wearing a long dark COMMODVS coat",
    sizes: ["XS", "S", "M", "L"],
    colours: [{ name: "Charcoal", swatch: "#2f2f2f" }, { name: "Stone", swatch: "#c9bba3" }],
    inventory: null, labels: ["New"], isNew: true,
  },
  {
    id: "cl-men-denim", name: "The Selvedge Denim", price: 440, collection: "house",
    category: "denim", gender: "men",
    description: "Heavyweight selvedge denim with a straight leg and a quiet finish. Thick, quality, no loud branding.",
    images: [trouser, tTailoring], imageAlt: "COMMODVS tailored trousers in stone",
    sizes: ["30", "32", "34", "36", "38"],
    colours: [{ name: "Indigo", swatch: "#26324a" }, { name: "Black", swatch: "#151515" }],
    inventory: null, labels: ["New"], isNew: true,
  },
  {
    id: "cl-tailored-blazer", name: "The Tailored Blazer", price: 980, collection: "house",
    category: "blazers", gender: "men",
    description: "An architectural blazer with a structured shoulder, cut to wear over knitwear, shirting or a heavyweight tee.",
    images: [blazer, tTailoring], imageAlt: "Charcoal COMMODVS tailored blazer",
    sizes: ["38", "40", "42", "44", "46"],
    colours: [{ name: "Charcoal", swatch: "#363636" }, { name: "Navy", swatch: "#1d2333" }],
    inventory: null, labels: ["New"], isNew: true,
  },
  {
    id: "cl-swim-shorts", name: "The Swim Shorts", price: 320, collection: "house",
    category: "swimwear", gender: "men",
    description: "Tailored swim shorts in a dense, quick-drying cloth with a quiet finish and no loud logo.",
    images: [tTailoring, trouser], imageAlt: "Man wearing COMMODVS tailoring",
    sizes: ["S", "M", "L", "XL"],
    colours: [{ name: "Navy", swatch: "#1d2333" }, { name: "Black", swatch: "#151515" }],
    inventory: null, labels: ["New"], isNew: true,
  },
  {
    id: "cl-crew-sweatshirt", name: "The Heavyweight Sweatshirt", price: 420, collection: "house",
    category: "sweatshirts", gender: "unisex",
    description: "A heavyweight crew sweatshirt with real structure. No graphic, no loud logo, just weight and quality.",
    spec: "Illustrative standard: heavyweight brushed fleece, ribbed collar, cuffs and hem.",
    images: [crewneck, tKnit], imageAlt: "COMMODVS heavyweight crew sweatshirt",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [{ name: "Stone", swatch: "#d8d1c5" }, { name: "Charcoal", swatch: "#3b3b3b" }],
    inventory: null, labels: ["New"], isNew: true,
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
    copy: "Architectural silhouettes, technical warmth, no patch and no bulky logo. The cut is the logo.",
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
        title: "Women's Ready-to-Wear",
        slug: "women-ready-to-wear",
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
      "The newest silhouettes from the main line. Outerwear leads, and every piece is built with weight, in every season.",
    filter: (p) => main(p) && Boolean(p.isNew),
  },
  women: {
    title: "Women",
    eyebrow: "COMMODVS",
    intro:
      "Architectural coats, essentials with weight, and shoes finished to the same standard. Accessible luxury, made special.",
    filter: (p) => main(p) && (p.gender === "women" || p.gender === "unisex"),
  },
  men: {
    title: "Men",
    eyebrow: "COMMODVS",
    intro:
      "Blazer-like outerwear with technical standards, heavyweight essentials, and shoes made with the same restraint.",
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
    title: "Ready to Wear Essentials",
    eyebrow: "Ready to Wear, All Season",
    intro: "Heavy cotton, dense knits and relaxed cuts. Essentials, elevated, and built to be felt in the hand.",
    filter: (p) => main(p) && p.category !== "outerwear" && p.category !== "shoes",
  },
  knitwear: {
    title: "Knitwear",
    eyebrow: "Ready to Wear",
    intro: "Dense knits with real weight, held to the same standard as the outerwear above them.",
    filter: (p) => main(p) && p.category === "knitwear",
  },
  tailoring: {
    title: "Tailoring",
    eyebrow: "Ready to Wear",
    intro: "Trousers and tailoring that hold their line, in every season.",
    filter: (p) => main(p) && p.category === "tailoring",
  },
  shirts: {
    title: "Shirts and Polos",
    eyebrow: "Ready to Wear",
    intro: "Shirting with structure and substance. Nothing to announce itself but the cut.",
    filter: (p) => main(p) && (p.category === "shirts" || p.category === "polo"),
  },
  "ready-to-wear": {
    title: "Ready to Wear",
    eyebrow: "Ready to Wear, All Season",
    intro:
      "Essentials, elevated. Heavy cotton, dense knits, relaxed cuts. A t-shirt with presence, a hoodie with structure, a trouser that holds its line.",
    filter: (p) =>
      main(p) && ["knitwear", "hoodies", "sweatshirts", "tailoring", "shirts", "polo", "tshirts", "dresses", "denim", "skirts", "swimwear", "shorts", "blazers", "outerwear"].includes(p.category),
  },
  "women-ready-to-wear": {
    title: "Women's Ready to Wear",
    eyebrow: "Ready to Wear",
    intro: "Heavyweight tees, knits, hoodies and trousers, cut with substance for every season.",
    filter: (p) =>
      main(p) &&
      ["knitwear", "hoodies", "sweatshirts", "tailoring", "shirts", "polo", "tshirts", "dresses", "denim", "skirts", "swimwear", "shorts", "blazers", "outerwear"].includes(p.category) &&
      (p.gender === "women" || p.gender === "unisex"),
  },
  "men-ready-to-wear": {
    title: "Men's Ready to Wear",
    eyebrow: "Ready to Wear",
    intro: "Heavyweight tees, knits, hoodies, shirting and wool trousers, made with the same quality as the outerwear.",
    filter: (p) =>
      main(p) &&
      ["knitwear", "hoodies", "sweatshirts", "tailoring", "shirts", "polo", "tshirts", "dresses", "denim", "skirts", "swimwear", "shorts", "blazers", "outerwear"].includes(p.category) &&
      (p.gender === "men" || p.gender === "unisex"),
  },
  sweaters: {
    title: "Sweaters",
    eyebrow: "Ready to Wear",
    intro: "Thick, quality sweaters with real weight. Heavyweight knits with a clean line, all year round.",
    filter: (p) => main(p) && p.category === "knitwear",
  },
  hoodies: {
    title: "Hoodies",
    eyebrow: "Ready to Wear",
    intro: "Heavyweight hoodies with no graphic and no loud logo. Weight, quality and structure.",
    filter: (p) => main(p) && p.category === "hoodies",
  },
  trousers: {
    title: "Trousers",
    eyebrow: "Ready to Wear",
    intro: "Substantial tailored trousers cut to be worn with everything, in every season.",
    filter: (p) => main(p) && p.category === "tailoring",
  },
  tshirts: {
    title: "T-Shirts",
    eyebrow: "Ready to Wear",
    intro: "Loose, heavyweight, a quiet COMMODVS shade at the chest. Basics, built to be felt in the hand.",
    filter: (p) => main(p) && p.category === "tshirts",
  },
  shoes: {
    title: "Shoes",
    eyebrow: "COMMODVS",
    intro:
      "Finished to the same standard. Boots, sneakers, loafers and runners, made with the same weight and restraint as the coats above them.",
    filter: (p) => main(p) && p.category === "shoes",
  },
  "women-shoes": {
    title: "Women's Shoes",
    eyebrow: "Shoes",
    intro: "Boots, sneakers and loafers finished to the same standard, for every season.",
    filter: (p) =>
      main(p) && p.category === "shoes" && (p.gender === "women" || p.gender === "unisex"),
  },
  "men-shoes": {
    title: "Men's Shoes",
    eyebrow: "Shoes",
    intro: "Chelsea boots, sneakers, loafers and runners, made with the same weight and restraint.",
    filter: (p) =>
      main(p) && p.category === "shoes" && (p.gender === "men" || p.gender === "unisex"),
  },
  boots: {
    title: "Boots",
    eyebrow: "Shoes",
    intro: "Clean-lined leather boots, finished to the same standard as the coats above them.",
    filter: (p) => main(p) && p.category === "shoes" && p.name.toLowerCase().includes("boot"),
  },
  sneakers: {
    title: "Sneakers",
    eyebrow: "Shoes",
    intro: "Minimal leather sneakers with no branding on the outside.",
    filter: (p) => main(p) && p.category === "shoes" && p.name.toLowerCase().includes("sneaker"),
  },
  loafers: {
    title: "Loafers and Runners",
    eyebrow: "Shoes",
    intro: "Leather loafers and all-weather runners, for every day of the year.",
    filter: (p) =>
      main(p) &&
      p.category === "shoes" &&
      (p.name.toLowerCase().includes("loafer") || p.name.toLowerCase().includes("runner")),
  },
  house: {
    title: "The Collection",
    eyebrow: "COMMODVS",
    intro:
      "The main line in full. True luxury craft, without the heritage markup. One-of-a-kind pieces from $300 to $1,500.",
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


// Gender-scoped taxonomy destinations (Ready-to-Wear and Shoes live inside
// Women and Men; Outerwear is the top-level signature).
const forGender = (g: Gender) => (p: Product) => main(p) && (p.gender === g || p.gender === "unisex");
const rtwCats = ["outerwear","knitwear","hoodies","sweatshirts","tailoring","shirts","polo","tshirts","dresses","denim","skirts","swimwear","shorts","blazers"];
const catPage = (title: string, eyebrow: string, intro: string, cats: string[], g?: Gender): ShopPage => ({
  title, eyebrow, intro,
  filter: (p) => main(p) && cats.includes(p.category) && (!g || p.gender === g || p.gender === "unisex"),
});
Object.assign(shopPages, {
  "women-new-in": { title: "Women's New In", eyebrow: "Women", intro: "The newest pieces for women, outerwear leading.", filter: (p: Product) => forGender("women")(p) && Boolean(p.isNew) },
  "men-new-in": { title: "Men's New In", eyebrow: "Men", intro: "The newest pieces for men, outerwear leading.", filter: (p: Product) => forGender("men")(p) && Boolean(p.isNew) },
  "women-essentials": catPage("Women's Essentials", "Ready-to-Wear", "The core pieces, built with weight: heavyweight tees, knits, hoodies and trousers.", ["tshirts","knitwear","hoodies","sweatshirts","tailoring"], "women"),
  "men-essentials": catPage("Men's Essentials", "Ready-to-Wear", "The core pieces, built with weight: heavyweight tees, polos, knits and trousers.", ["tshirts","polo","knitwear","hoodies","sweatshirts","tailoring"], "men"),
  essentials: catPage("The Essentials", "Ready-to-Wear", "The core pieces, built with weight, in every season.", ["tshirts","polo","knitwear","hoodies","sweatshirts","tailoring"]),
  "women-coats-jackets": catPage("Women's Coats and Jackets", "Ready-to-Wear", "Architectural coats and jackets, cut like tailoring.", ["outerwear"], "women"),
  "men-outerwear-coats": catPage("Men's Outerwear and Coats", "Ready-to-Wear", "Overcoats and shells cut like blazers, built to a technical standard.", ["outerwear"], "men"),
  "women-coats": { title: "Women's Coats", eyebrow: "Outerwear", intro: "Long, architectural coats for women.", filter: (p: Product) => main(p) && p.category === "outerwear" && p.gender === "women" && p.name.toLowerCase().includes("coat") },
  "women-jackets": { title: "Women's Jackets", eyebrow: "Outerwear", intro: "Architectural jackets for women, for every season.", filter: (p: Product) => main(p) && p.category === "outerwear" && p.gender === "women" && p.name.toLowerCase().includes("jacket") },
  "men-coats": { title: "Men's Coats", eyebrow: "Outerwear", intro: "Long overcoats for men, cut like tailoring.", filter: (p: Product) => main(p) && p.category === "outerwear" && p.gender === "men" && (p.name.toLowerCase().includes("coat") || p.name.toLowerCase().includes("overcoat")) },
  "men-jackets": { title: "Men's Jackets", eyebrow: "Outerwear", intro: "Tailored shells and jackets for men, for every season.", filter: (p: Product) => main(p) && p.category === "outerwear" && p.gender === "men" && (p.name.toLowerCase().includes("shell") || p.name.toLowerCase().includes("jacket")) },
  "women-tshirts-sweatshirts": catPage("Women's T-Shirts and Sweatshirts", "Ready-to-Wear", "Heavyweight tees and sweatshirts, loose, thick and quiet.", ["tshirts","sweatshirts","hoodies"], "women"),
  "men-tshirts-polos": catPage("Men's T-Shirts and Polos", "Ready-to-Wear", "Heavyweight tees and structured polos with no loud logo.", ["tshirts","polo"], "men"),
  "women-knitwear": catPage("Women's Knitwear", "Ready-to-Wear", "Dense knits with real weight, in every season.", ["knitwear"], "women"),
  "men-knitwear-sweatshirts": catPage("Men's Knitwear and Sweatshirts", "Ready-to-Wear", "Dense knits and heavyweight sweatshirts, built to be kept.", ["knitwear","sweatshirts","hoodies"], "men"),
  dresses: catPage("Dresses", "Ready-to-Wear", "Knit dresses with a clean, architectural line.", ["dresses"], "women"),
  "women-tops-shirts": catPage("Women's Tops and Shirts", "Ready-to-Wear", "Shirting and tops with structure and substance.", ["shirts","tshirts"], "women"),
  "women-denim": catPage("Women's Denim", "Ready-to-Wear", "Heavyweight denim with a clean finish.", ["denim"], "women"),
  "men-denim": catPage("Men's Denim", "Ready-to-Wear", "Heavyweight selvedge denim, quiet and substantial.", ["denim"], "men"),
  denim: catPage("Denim", "Ready-to-Wear", "Heavyweight denim, built with weight.", ["denim"]),
  "women-pants-shorts": catPage("Women's Pants and Shorts", "Ready-to-Wear", "Tailored pants and shorts that hold their line.", ["tailoring","shorts"], "women"),
  "men-pants": catPage("Men's Pants", "Ready-to-Wear", "Substantial trousers cut with a clean drape.", ["tailoring"], "men"),
  pants: catPage("Pants", "Ready-to-Wear", "Tailored pants that hold their line, in every season.", ["tailoring"]),
  skirts: catPage("Skirts", "Ready-to-Wear", "Pleated skirts with substance and a clean line.", ["skirts"], "women"),
  "women-swimwear": catPage("Women's Swimwear", "Ready-to-Wear", "Sculpted swimwear in dense, quality fabric.", ["swimwear"], "women"),
  "men-swimwear": catPage("Men's Swimwear", "Ready-to-Wear", "Tailored swim shorts with a quiet finish.", ["swimwear"], "men"),
  swimwear: catPage("Swimwear", "Ready-to-Wear", "Swimwear finished to the same standard.", ["swimwear"]),
  "men-shirts": catPage("Men's Shirts", "Ready-to-Wear", "Shirting with structure and substance.", ["shirts"], "men"),
  "men-tailoring": catPage("Men's Tailoring", "Ready-to-Wear", "Blazers and trousers that hold their line.", ["tailoring","blazers"], "men"),
  "men-blazers-jackets": catPage("Men's Blazers and Jackets", "Ready-to-Wear", "Architectural blazers and tailored jackets.", ["blazers","outerwear"], "men"),
  blazers: catPage("Blazers and Jackets", "Ready-to-Wear", "Architectural blazers, cut with discipline.", ["blazers"]),
  "women-boots": { title: "Women's Boots", eyebrow: "Shoes", intro: "Clean-lined leather boots, finished to the same standard.", filter: (p: Product) => forGender("women")(p) && p.category === "shoes" && p.name.toLowerCase().includes("boot") },
  "men-boots": { title: "Men's Boots", eyebrow: "Shoes", intro: "Chelsea and leather boots, finished to the same standard.", filter: (p: Product) => forGender("men")(p) && p.category === "shoes" && p.name.toLowerCase().includes("boot") },
  "women-sneakers": { title: "Women's Sneakers", eyebrow: "Shoes", intro: "Minimal leather sneakers with no branding on the outside.", filter: (p: Product) => forGender("women")(p) && p.category === "shoes" && p.name.toLowerCase().includes("sneaker") },
  "men-sneakers": { title: "Men's Sneakers", eyebrow: "Shoes", intro: "Minimal leather sneakers with no branding on the outside.", filter: (p: Product) => forGender("men")(p) && p.category === "shoes" && p.name.toLowerCase().includes("sneaker") },
  "women-loafers": { title: "Women's Loafers", eyebrow: "Shoes", intro: "Clean leather loafers with a substantial sole.", filter: (p: Product) => forGender("women")(p) && p.category === "shoes" && p.name.toLowerCase().includes("loafer") },
  "men-loafers": { title: "Men's Loafers", eyebrow: "Shoes", intro: "Clean leather loafers with a substantial sole.", filter: (p: Product) => forGender("men")(p) && p.category === "shoes" && p.name.toLowerCase().includes("loafer") },
  "women-runners": { title: "Women's Runners", eyebrow: "Shoes", intro: "All-weather runners built for the city.", filter: (p: Product) => forGender("women")(p) && p.category === "shoes" && p.name.toLowerCase().includes("runner") },
  "men-runners": { title: "Men's Runners", eyebrow: "Shoes", intro: "All-weather runners built for the city.", filter: (p: Product) => forGender("men")(p) && p.category === "shoes" && p.name.toLowerCase().includes("runner") },
  runners: { title: "Runners", eyebrow: "Shoes", intro: "All-weather runners built for the city, every day of the year.", filter: (p: Product) => main(p) && p.category === "shoes" && p.name.toLowerCase().includes("runner") },
  "imperial-ready-to-wear": { title: "Imperial Ready-to-Wear", eyebrow: "COMMODVS Imperial", intro: "Ceremonial tailoring and dense cashmere from the ultra-luxury branch.", filter: (p: Product) => imp(p) && ["tailoring","cashmere"].includes(p.category) },
});

// Legacy bookmarks keep working.
shopPages["new-arrivals"] = shopPages["new-in"]!;
shopPages["classic"] = shopPages["house"]!;
shopPages["accessories"] = shopPages["leather"]!;
shopPages["polo"] = shopPages["shirts"]!;
shopPages["footwear"] = shopPages["shoes"]!;
shopPages["women-footwear"] = shopPages["women-shoes"]!;
shopPages["men-footwear"] = shopPages["men-shoes"]!;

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
  shoes: ["footwear", "shoes", "shoe", "boots", "boot", "sneakers", "sneaker", "loafers", "loafer", "runner", "runners"],
  tshirts: ["tshirt", "tee", "t-shirt", "shirt"],
  dresses: ["dress"],
  denim: ["jeans", "jean"],
  skirts: ["skirt"],
  swimwear: ["swim", "swimsuit"],
  blazers: ["blazer", "jacket"],
  sweatshirts: ["sweatshirt", "crew"],
  shorts: ["short"],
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
