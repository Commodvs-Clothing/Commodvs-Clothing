import womenImage from "@/assets/t-knit.jpg";
import menImage from "@/assets/t-tailoring.jpg";
import accessoriesImage from "@/assets/t-leather.jpg";

export const navItems = [
  { label: "NEW ARRIVALS", slug: "new-arrivals" },
  { label: "WOMEN", slug: "women" },
  { label: "MEN", slug: "men" },
  { label: "ACCESSORIES", slug: "accessories" },
  { label: "IMPERIAL", slug: "imperial" },
];
export interface MenuLink { label: string; slug: string; house?: boolean }
export interface MenuGroup { title: string; links: MenuLink[] }
const slugify = (label: string) => label.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const group = (scope: string, title: string, labels: string[]): MenuGroup => ({ title, links: labels.map(label => ({ label, slug: `${scope}-${slugify(label)}` })) });
const featured = (scope: string): MenuGroup => group(scope, "NEW & FEATURED", ["New Arrivals", "Best Sellers", "Exclusive Pieces", "The Latest Collection", `Shop All ${scope === "women" ? "Women" : "Men"}`]);
const house: MenuGroup = { title: "THE HOUSE", links: [{ label: "Explore Imperial", slug: "imperial" }, { label: "Editorial & Campaigns", slug: "journal", house: true }] };
export const megaMenus: Record<string, { image: string; caption: string; groups: MenuGroup[] }> = {
  women: { image: womenImage, caption: "The Women's Edit", groups: [
    featured("women"),
    group("women", "READY-TO-WEAR", ["View All Clothing", "Dresses", "Tops & Blouses", "Shirts", "T-Shirts", "Knitwear", "Sweaters & Cardigans", "Blazers", "Coats & Jackets", "Trousers", "Jeans", "Skirts", "Matching Sets"]),
    group("women", "FOOTWEAR", ["View All Footwear", "Sneakers", "Loafers", "Flats", "Heels", "Boots", "Sandals"]),
    group("women", "ACCESSORIES", ["View All Accessories", "Handbags", "Shoulder Bags", "Totes", "Small Leather Goods", "Belts", "Scarves", "Sunglasses", "Hats"]), house,
  ] },
  men: { image: menImage, caption: "The Men's Edit", groups: [
    featured("men"),
    group("men", "READY-TO-WEAR", ["View All Clothing", "Polo Shirts", "T-Shirts", "Shirts", "Oxford Shirts", "Knitwear", "Sweaters & Cardigans", "Sweatshirts", "Blazers", "Suits & Tailoring", "Coats & Jackets", "Trousers", "Jeans", "Shorts"]),
    group("men", "FOOTWEAR", ["View All Footwear", "Sneakers", "Loafers", "Dress Shoes", "Boots", "Sandals"]),
    group("men", "ACCESSORIES", ["View All Accessories", "Bags & Travel", "Leather Goods", "Belts", "Wallets", "Scarves", "Hats & Caps", "Sunglasses", "Ties"]), house,
  ] },
  accessories: { image: accessoriesImage, caption: "Leather & Accessories", groups: [
    group("accessories", "BAGS", ["All Bags", "Totes", "Shoulder Bags", "Crossbody Bags", "Handbags", "Travel & Weekender Bags"]),
    group("accessories", "LEATHER GOODS", ["Wallets", "Card Holders", "Belts", "Small Leather Accessories"]),
    group("accessories", "FINISHING TOUCHES", ["Scarves", "Sunglasses", "Hats & Caps", "Jewellery", "Other Accessories"]),
    { title: "DISCOVER", links: [{ label: "New Arrivals", slug: "accessories-new-arrivals" }, { label: "Exclusive Pieces", slug: "accessories-exclusive-pieces" }, { label: "Explore Imperial", slug: "imperial" }] },
  ] },
};