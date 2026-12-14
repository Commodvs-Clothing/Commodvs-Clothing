import womenImage from "@/assets/t-outerwear.jpg";
import menImage from "@/assets/hero-imperial.jpg";
import outerwearImage from "@/assets/season.jpg";
import readyToWearImage from "@/assets/t-knit.jpg";
import footwearImage from "@/assets/t-leather.jpg";
import imperialImage from "@/assets/t-cashmere.jpg";

// Category menu definitions live here (house rule). Every slug below is a
// real shop destination defined in catalog.ts, and every destination has
// products. Desktop and mobile navigation both derive from these lists.
// New In stays in the footer and dropdowns so the top bar fits one line
// with Ready to Wear and Footwear added.
export const navItems = [
  { label: "Women", slug: "women" },
  { label: "Men", slug: "men" },
  { label: "Outerwear", slug: "outerwear" },
  { label: "Ready to Wear", slug: "ready-to-wear" },
  { label: "Footwear", slug: "footwear" },
  { label: "Imperial", slug: "imperial" },
];

export interface MenuLink {
  label: string;
  slug: string;
  house?: boolean;
}
export interface MenuGroup {
  title: string;
  links: MenuLink[];
}

const shop = (label: string, slug: string): MenuLink => ({ label, slug });
const house = (label: string, slug: string): MenuLink => ({ label, slug, house: true });

export const megaMenus: Record<
  string,
  { image: string; caption: string; alt: string; featuredSlug: string; groups: MenuGroup[] }
> = {
  women: {
    image: womenImage,
    caption: "Women's Outerwear",
    alt: "Woman wearing a long dark COMMODVS coat with a high collar",
    featuredSlug: "women-outerwear",
    groups: [
      {
        title: "Outerwear",
        links: [
          shop("All Women's Outerwear", "women-outerwear"),
          shop("All Signature Outerwear", "outerwear"),
          shop("New In", "new-in"),
        ],
      },
      {
        title: "Ready to Wear",
        links: [
          shop("All Women's Ready to Wear", "women-ready-to-wear"),
          shop("Sweaters", "sweaters"),
          shop("Hoodies", "hoodies"),
          shop("T-Shirts", "tshirts"),
          shop("Trousers", "trousers"),
        ],
      },
      {
        title: "Footwear",
        links: [
          shop("All Women's Footwear", "women-footwear"),
          shop("Boots", "boots"),
          shop("Sneakers", "sneakers"),
        ],
      },
      {
        title: "The House",
        links: [
          shop("Shop All Women", "women"),
          house("Our Philosophy", "philosophy"),
          shop("Enter Imperial", "imperial"),
        ],
      },
    ],
  },
  men: {
    image: menImage,
    caption: "Men's Outerwear",
    alt: "Man wearing a long camel COMMODVS overcoat over a suit",
    featuredSlug: "men-outerwear",
    groups: [
      {
        title: "Outerwear",
        links: [
          shop("All Men's Outerwear", "men-outerwear"),
          shop("All Signature Outerwear", "outerwear"),
          shop("New In", "new-in"),
        ],
      },
      {
        title: "Ready to Wear",
        links: [
          shop("All Men's Ready to Wear", "men-ready-to-wear"),
          shop("Sweaters", "sweaters"),
          shop("Hoodies", "hoodies"),
          shop("T-Shirts", "tshirts"),
          shop("Shirts and Polos", "shirts"),
          shop("Trousers", "trousers"),
        ],
      },
      {
        title: "Footwear",
        links: [
          shop("All Men's Footwear", "men-footwear"),
          shop("Boots", "boots"),
          shop("Sneakers", "sneakers"),
        ],
      },
      {
        title: "The House",
        links: [
          shop("Shop All Men", "men"),
          house("Our Philosophy", "philosophy"),
          shop("Enter Imperial", "imperial"),
        ],
      },
    ],
  },
  outerwear: {
    image: outerwearImage,
    caption: "Tailored for Sub-Zero",
    alt: "Woman and man wearing long COMMODVS coats by the winter sea",
    featuredSlug: "outerwear",
    groups: [
      {
        title: "By Silhouette",
        links: [
          shop("Women's Coats", "women-outerwear"),
          shop("Men's Coats", "men-outerwear"),
          shop("All Signature Outerwear", "outerwear"),
        ],
      },
      {
        title: "Worn Underneath",
        links: [
          shop("Ready to Wear", "ready-to-wear"),
          shop("Sweaters", "sweaters"),
          shop("Hoodies", "hoodies"),
        ],
      },
      {
        title: "Complete the Look",
        links: [shop("Footwear", "footwear"), shop("Boots", "boots"), shop("New In", "new-in")],
      },
      {
        title: "The House",
        links: [
          house("The Technical Standard", "philosophy"),
          shop("Imperial Outerwear", "imperial-outerwear"),
        ],
      },
    ],
  },
  "ready-to-wear": {
    image: readyToWearImage,
    caption: "All Season, All Weather",
    alt: "Woman wearing cream COMMODVS knitwear",
    featuredSlug: "ready-to-wear",
    groups: [
      {
        title: "Sweaters and Hoodies",
        links: [
          shop("Sweaters", "sweaters"),
          shop("Hoodies", "hoodies"),
          shop("All Knitwear", "knitwear"),
        ],
      },
      {
        title: "Tops and Tailoring",
        links: [
          shop("T-Shirts", "tshirts"),
          shop("Shirts and Polos", "shirts"),
          shop("Trousers", "trousers"),
          shop("All Tailoring", "tailoring"),
        ],
      },
      {
        title: "By Collection",
        links: [
          shop("Women's Ready to Wear", "women-ready-to-wear"),
          shop("Men's Ready to Wear", "men-ready-to-wear"),
          shop("All Ready to Wear", "ready-to-wear"),
        ],
      },
      {
        title: "Complete the Look",
        links: [
          shop("Signature Outerwear", "outerwear"),
          shop("Footwear", "footwear"),
          shop("New In", "new-in"),
        ],
      },
    ],
  },
  footwear: {
    image: footwearImage,
    caption: "All Kinds of Shoes, All Weather",
    alt: "COMMODVS leather goods in espresso tones",
    featuredSlug: "footwear",
    groups: [
      {
        title: "By Style",
        links: [
          shop("Boots", "boots"),
          shop("Sneakers", "sneakers"),
          shop("Loafers and Runners", "loafers"),
          shop("All Footwear", "footwear"),
        ],
      },
      {
        title: "By Collection",
        links: [
          shop("Women's Footwear", "women-footwear"),
          shop("Men's Footwear", "men-footwear"),
        ],
      },
      {
        title: "Complete the Look",
        links: [
          shop("Signature Outerwear", "outerwear"),
          shop("Ready to Wear", "ready-to-wear"),
          shop("New In", "new-in"),
        ],
      },
      {
        title: "The House",
        links: [house("Our Philosophy", "philosophy"), shop("Enter Imperial", "imperial")],
      },
    ],
  },
  imperial: {
    image: imperialImage,
    caption: "COMMODVS Imperial",
    alt: "Portrait of a man wearing a brown Imperial cashmere roll neck",
    featuredSlug: "imperial",
    groups: [
      {
        title: "Imperial",
        links: [
          shop("Enter Imperial", "imperial"),
          shop("Imperial Outerwear", "imperial-outerwear"),
          shop("Imperial Tailoring", "imperial-tailoring"),
        ],
      },
      {
        title: "Materials",
        links: [shop("Fine Cashmere", "cashmere"), shop("Leather Goods", "leather")],
      },
      {
        title: "The House",
        links: [house("Our Story", "our-story"), house("Our Philosophy", "philosophy")],
      },
    ],
  },
};
