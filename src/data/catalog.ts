// Illustrative sample catalogue. Replace with verified product data from a commerce provider later.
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
import heroHouse from "@/assets/hero-classic.jpg";
import { megaMenus } from "./navigation";
import heroImperial from "@/assets/hero-imperial.jpg";

export type CollectionId = "house" | "imperial";
export type Gender = "women" | "men" | "unisex";

export interface Colour { name: string; swatch: string } // swatch: CSS colour for display only
export interface Product {
  id: string;
  name: string;
  price: number; // CAD
  collection: CollectionId;
  category: string; // category slug
  gender: Gender;
  description: string;
  images: string[];
  sizes: string[];
  colours: Colour[];
  inventory: number | null; // placeholder until real stock data is connected
  labels?: ("NEW" | "EXCLUSIVE")[];
  isNew?: boolean;
}

const house: Product[] = [
  { id: "cl-signature-polo", name: "The Signature Cotton Polo", price: 110, collection: "house", category: "polo", gender: "men",
    description: "A clean, everyday polo with a structured collar and a relaxed, considered fit.",
    images: [polo, tPolo], sizes: ["XS", "S", "M", "L", "XL"],
    colours: [{ name: "Navy", swatch: "#1f2a44" }, { name: "White", swatch: "#f4f2ec" }, { name: "Stone", swatch: "#d8d1c5" }],
    inventory: null, labels: ["NEW"], isNew: true },
  { id: "cl-oxford-shirt", name: "The Oxford Shirt", price: 145, collection: "house", category: "shirts", gender: "men",
    description: "A button-down Oxford shirt designed to move easily between the office and the weekend.",
    images: [oxford, tTailoring], sizes: ["S", "M", "L", "XL"],
    colours: [{ name: "White", swatch: "#f7f7f5" }, { name: "Pale Blue", swatch: "#c9d6e4" }],
    inventory: null },
  { id: "cl-fine-gauge-knit", name: "The Fine-Gauge Knit", price: 195, collection: "house", category: "knitwear", gender: "women",
    description: "A lightweight crewneck knit with a soft hand, made for layering through the seasons.",
    images: [knit, tKnit], sizes: ["XS", "S", "M", "L"],
    colours: [{ name: "Oatmeal", swatch: "#d9cbb4" }, { name: "Ivory", swatch: "#f2ede2" }, { name: "Charcoal", swatch: "#3b3b3b" }],
    inventory: null, labels: ["NEW"], isNew: true },
  { id: "cl-everyday-trouser", name: "The Everyday Tailored Trouser", price: 210, collection: "house", category: "tailoring", gender: "women",
    description: "A pleated, straight-leg trouser with a clean drape and an easy, polished finish.",
    images: [trouser, tTailoring], sizes: ["24", "26", "28", "30", "32"],
    colours: [{ name: "Stone", swatch: "#c9bba3" }, { name: "Charcoal", swatch: "#3b3b3b" }],
    inventory: null },
];

const imperial: Product[] = [
  { id: "im-cashmere-overcoat", name: "The Cashmere Overcoat", price: 1450, collection: "imperial", category: "outerwear", gender: "women",
    description: "A long, belted overcoat with a softly structured shoulder and a generous lapel.",
    images: [overcoat, tOuterwear], sizes: ["XS", "S", "M", "L"],
    colours: [{ name: "Camel", swatch: "#b88a5a" }, { name: "Charcoal", swatch: "#2f2f2f" }],
    inventory: null, labels: ["EXCLUSIVE"], isNew: true },
  { id: "im-double-breasted-blazer", name: "The Double-Breasted Wool Blazer", price: 1100, collection: "imperial", category: "tailoring", gender: "men",
    description: "A peak-lapel, double-breasted blazer cut for a strong, elegant silhouette.",
    images: [blazer, heroImperial], sizes: ["38", "40", "42", "44", "46"],
    colours: [{ name: "Charcoal", swatch: "#363636" }, { name: "Navy", swatch: "#1d2333" }],
    inventory: null },
  { id: "im-cashmere-crewneck", name: "The Cashmere Crewneck", price: 680, collection: "imperial", category: "cashmere", gender: "men",
    description: "A dense, refined crewneck with a close rib finish at the collar, cuffs and hem.",
    images: [crewneck, tCashmere], sizes: ["S", "M", "L", "XL"],
    colours: [{ name: "Chocolate", swatch: "#4a3326" }, { name: "Camel", swatch: "#b88a5a" }, { name: "Black", swatch: "#151515" }],
    inventory: null, isNew: true },
  { id: "im-leather-weekender", name: "The Italian Leather Weekender", price: 890, collection: "imperial", category: "leather", gender: "unisex",
    description: "A structured weekender with rolled handles and a detachable shoulder strap.",
    images: [weekender, tLeather], sizes: ["One Size"],
    colours: [{ name: "Espresso", swatch: "#3e2a1f" }],
    inventory: null, labels: ["EXCLUSIVE"] },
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
  secondaryCta: { label: string; slug: string };
  heroImage: string;
  tone: "light" | "dark";
  tiles: { title: string; slug: string; image: string }[];
  categoryList: string[];
}

export const collections: Record<CollectionId, CollectionContent> = {
  house: {
    id: "house", title: "COMMODVS", headline: "The Art of Everyday.",
    copy: "Considered essentials. Enduring style. Designed to be worn beyond the season.",
    primaryCta: { label: "EXPLORE THE COLLECTION", slug: "house" },
    secondaryCta: { label: "EXPLORE THE COLLECTION", slug: "house" },
    heroImage: heroHouse, tone: "light",
    tiles: [
      { title: "The Polo", slug: "polo", image: tPolo },
      { title: "Essential Knitwear", slug: "knitwear", image: tKnit },
      { title: "Everyday Tailoring", slug: "tailoring", image: tTailoring },
    ],
    categoryList: ["Polo shirts", "Oxford shirts", "T-shirts", "Knitwear", "Tailored trousers", "Everyday accessories"],
  },
  imperial: {
    id: "imperial", title: "COMMODVS IMPERIAL", headline: "An Exceptional Expression.",
    copy: "Reserved for the extraordinary. A considered collection of exceptional materials, refined silhouettes and enduring design.",
    primaryCta: { label: "DISCOVER IMPERIAL", slug: "imperial" },
    secondaryCta: { label: "EXPLORE THE COLLECTION", slug: "imperial" },
    heroImage: heroImperial, tone: "dark",
    tiles: [
      { title: "The Outerwear Collection", slug: "outerwear", image: tOuterwear },
      { title: "Fine Cashmere", slug: "cashmere", image: tCashmere },
      { title: "Leather & Accessories", slug: "leather", image: tLeather },
    ],
    categoryList: ["Cashmere & fine knitwear", "Tailored coats", "Double-breasted blazers", "Premium leather goods", "Silk scarves", "Limited pieces"],
  },
};

// Shop destinations. Each slug maps to a title and a product filter.
export const shopPages: Record<string, { title: string; eyebrow: string; filter: (p: Product) => boolean }> = {
  "new-arrivals": { title: "New Arrivals", eyebrow: "The Season", filter: (p) => !!p.isNew },
  women: { title: "Women", eyebrow: "The House", filter: (p) => p.gender === "women" || p.gender === "unisex" },
  men: { title: "Men", eyebrow: "The House", filter: (p) => p.gender === "men" || p.gender === "unisex" },
  accessories: { title: "Accessories", eyebrow: "The House", filter: (p) => p.category === "leather" },
  house: { title: "The Collection", eyebrow: "The House", filter: () => true },
  imperial: { title: "COMMODVS Imperial", eyebrow: "The Collection", filter: (p) => p.collection === "imperial" },
  polo: { title: "The Polo", eyebrow: "The House", filter: (p) => p.category === "polo" },
  shirts: { title: "Shirts", eyebrow: "The House", filter: (p) => p.category === "shirts" },
  knitwear: { title: "Essential Knitwear", eyebrow: "The House", filter: (p) => p.collection === "house" && p.category === "knitwear" },
  tailoring: { title: "Tailoring", eyebrow: "The House", filter: (p) => p.category === "tailoring" },
  outerwear: { title: "The Outerwear Collection", eyebrow: "Imperial", filter: (p) => p.category === "outerwear" },
  cashmere: { title: "Fine Cashmere", eyebrow: "Imperial", filter: (p) => p.category === "cashmere" },
  leather: { title: "Leather & Accessories", eyebrow: "Imperial", filter: (p) => p.category === "leather" },
};

export const formatCAD = (n: number) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(n);

export function searchCatalog(q: string): Product[] {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return allProducts.filter((p) =>
    [p.name, p.category, p.collection, p.gender, p.description, ...p.colours.map((c) => c.name)].join(" ").toLowerCase().includes(s),
  );
}

// Preserve legacy bookmarks without presenting a separate branded tier.
const housePage = shopPages["house"];
if (housePage) shopPages["classic"] = housePage;
const categoryNames: Record<string, string[]> = {
  "Polo Shirts": ["polo"], "Shirts": ["shirts"], "Oxford Shirts": ["shirts"],
  "Knitwear": ["knitwear", "cashmere"], "Sweaters & Cardigans": ["knitwear", "cashmere"],
  "Blazers": ["tailoring"], "Suits & Tailoring": ["tailoring"], "Trousers": ["tailoring"],
  "Coats & Jackets": ["outerwear"], "View All Accessories": ["leather"],
  "All Bags": ["leather"], "Bags & Travel": ["leather"], "Leather Goods": ["leather"],
  "Travel & Weekender Bags": ["leather"],
};
export function matchesMenuCategory(p: Product, scope: string, label: string) {
  if (scope === "women" && p.gender !== "women" && p.gender !== "unisex") return false;
  if (scope === "men" && p.gender !== "men" && p.gender !== "unisex") return false;
  if (scope === "accessories" && p.category !== "leather") return false;
  if (label === "New Arrivals") return Boolean(p.isNew);
  if (label === "Exclusive Pieces") return Boolean(p.labels?.includes("EXCLUSIVE"));
  if (label === "The Latest Collection" || label.startsWith("Shop All")) return true;
  if (label === "View All Clothing") return p.category !== "leather";
  if (label === "Best Sellers") return false; // No verified sales rankings.
  if (label === "Blazers") return p.name.includes("Blazer");
  if (label === "Trousers") return p.name.includes("Trouser");
  return categoryNames[label]?.includes(p.category) ?? false;
}
for (const [scope, menu] of Object.entries(megaMenus)) {
  for (const group of menu.groups) for (const link of group.links) {
    if (link.house || link.slug === "imperial") continue;
    shopPages[link.slug] = { title: link.label, eyebrow: scope === "accessories" ? "Accessories" : scope === "women" ? "Women" : "Men", filter: p => matchesMenuCategory(p, scope, link.label) };
  }
}
