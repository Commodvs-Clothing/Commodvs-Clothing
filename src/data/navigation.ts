import womenImage from "@/assets/t-outerwear.jpg";
import menImage from "@/assets/hero-imperial.jpg";
import outerwearImage from "@/assets/season.jpg";
import imperialImage from "@/assets/t-cashmere.jpg";

// Category menu definitions live here (house rule). Taxonomy, corrected
// 2026-12-13: Ready-to-Wear and Shoes are column headers INSIDE Women and
// Men, not top-level items. Outerwear stays top-level as the signature.
// Every slug is a real shop destination in catalog.ts with products.
// Desktop and mobile navigation both derive from these lists.
export const navItems = [
  { label: "Women", slug: "women" },
  { label: "Men", slug: "men" },
  { label: "Outerwear", slug: "outerwear" },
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
        title: "Ready-to-Wear",
        links: [
          shop("View All", "women-ready-to-wear"),
          shop("New In", "women-new-in"),
          shop("The Essentials", "women-essentials"),
          shop("Coats and Jackets", "women-coats-jackets"),
          shop("T-Shirts and Sweatshirts", "women-tshirts-sweatshirts"),
          shop("Knitwear", "women-knitwear"),
          shop("Dresses", "dresses"),
          shop("Tops and Shirts", "women-tops-shirts"),
          shop("Denim", "women-denim"),
          shop("Pants and Shorts", "women-pants-shorts"),
          shop("Skirts", "skirts"),
          shop("Swimwear", "women-swimwear"),
        ],
      },
      {
        title: "Shoes",
        links: [
          shop("View All Shoes", "women-shoes"),
          shop("Boots", "women-boots"),
          shop("Sneakers", "women-sneakers"),
          shop("Loafers", "women-loafers"),
          shop("Runners", "women-runners"),
        ],
      },
      {
        title: "The House",
        links: [
          shop("Shop All Women", "women"),
          shop("Signature Outerwear", "outerwear"),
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
        title: "Ready-to-Wear",
        links: [
          shop("View All", "men-ready-to-wear"),
          shop("New In", "men-new-in"),
          shop("The Essentials", "men-essentials"),
          shop("Outerwear and Coats", "men-outerwear-coats"),
          shop("T-Shirts and Polos", "men-tshirts-polos"),
          shop("Knitwear and Sweatshirts", "men-knitwear-sweatshirts"),
          shop("Denim", "men-denim"),
          shop("Shirts", "men-shirts"),
          shop("Pants", "men-pants"),
          shop("Tailoring", "men-tailoring"),
          shop("Blazers and Jackets", "men-blazers-jackets"),
          shop("Swimwear", "men-swimwear"),
        ],
      },
      {
        title: "Shoes",
        links: [
          shop("View All Shoes", "men-shoes"),
          shop("Boots", "men-boots"),
          shop("Sneakers", "men-sneakers"),
          shop("Loafers", "men-loafers"),
          shop("Runners", "men-runners"),
        ],
      },
      {
        title: "The House",
        links: [
          shop("Shop All Men", "men"),
          shop("Signature Outerwear", "outerwear"),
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
        title: "Women's Outerwear",
        links: [
          shop("View All", "women-outerwear"),
          shop("Coats", "women-coats"),
          shop("Jackets", "women-jackets"),
          shop("New In", "women-new-in"),
        ],
      },
      {
        title: "Men's Outerwear",
        links: [
          shop("View All", "men-outerwear"),
          shop("Coats", "men-coats"),
          shop("Jackets", "men-jackets"),
          shop("New In", "men-new-in"),
        ],
      },
      {
        title: "The House",
        links: [
          shop("All Signature Outerwear", "outerwear"),
          shop("The Essentials", "essentials"),
          house("The Technical Standard", "philosophy"),
          shop("Imperial Outerwear", "imperial-outerwear"),
        ],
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
        title: "Ready-to-Wear",
        links: [
          shop("View All", "imperial-ready-to-wear"),
          shop("Outerwear and Coats", "imperial-outerwear"),
          shop("Tailoring", "imperial-tailoring"),
          shop("Fine Cashmere", "cashmere"),
        ],
      },
      {
        title: "The House",
        links: [
          shop("Enter Imperial", "imperial"),
          shop("Leather Goods", "leather"),
          house("Our Story", "our-story"),
          house("Our Philosophy", "philosophy"),
        ],
      },
    ],
  },
};
