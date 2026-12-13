import womenImage from "@/assets/t-outerwear.jpg";
import menImage from "@/assets/hero-imperial.jpg";
import outerwearImage from "@/assets/season.jpg";
import imperialImage from "@/assets/t-cashmere.jpg";

// Category menu definitions live here (house rule). Every slug below is a
// real shop destination defined in catalog.ts, and every destination has
// products. Desktop and mobile navigation both derive from these lists.
export const navItems = [
  { label: "New In", slug: "new-in" },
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
  { image: string; caption: string; alt: string; groups: MenuGroup[] }
> = {
  women: {
    image: womenImage,
    caption: "Women's Outerwear",
    alt: "Woman wearing a long dark COMMODVS coat with a high collar",
    groups: [
      {
        title: "Outerwear",
        links: [
          shop("All Women's Outerwear", "women-outerwear"),
          shop("All Outerwear", "outerwear"),
        ],
      },
      {
        title: "The Layering Wardrobe",
        links: [
          shop("Knitwear", "knitwear"),
          shop("Tailoring", "tailoring"),
          shop("Shop All Women", "women"),
        ],
      },
      {
        title: "The House",
        links: [house("Our Philosophy", "philosophy"), shop("Enter Imperial", "imperial")],
      },
    ],
  },
  men: {
    image: menImage,
    caption: "Men's Outerwear",
    alt: "Man wearing a long camel COMMODVS overcoat over a suit",
    groups: [
      {
        title: "Outerwear",
        links: [shop("All Men's Outerwear", "men-outerwear"), shop("All Outerwear", "outerwear")],
      },
      {
        title: "The Layering Wardrobe",
        links: [
          shop("Shirts and Polos", "shirts"),
          shop("Tailoring", "tailoring"),
          shop("Shop All Men", "men"),
        ],
      },
      {
        title: "The House",
        links: [house("Our Philosophy", "philosophy"), shop("Enter Imperial", "imperial")],
      },
    ],
  },
  outerwear: {
    image: outerwearImage,
    caption: "Tailored for Sub-Zero",
    alt: "Woman and man wearing long COMMODVS coats by the winter sea",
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
        links: [shop("The Layering Wardrobe", "layering"), shop("New In", "new-in")],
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
  imperial: {
    image: imperialImage,
    caption: "COMMODVS Imperial",
    alt: "Portrait of a man wearing a brown Imperial cashmere roll neck",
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
