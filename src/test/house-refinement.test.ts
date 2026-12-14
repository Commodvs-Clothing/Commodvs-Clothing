import { describe, expect, it } from "vitest";
import { allProducts, catalog, searchCatalog, shopPages } from "@/data/catalog";
import { megaMenus, navItems } from "@/data/navigation";
import { sanitizeCart } from "@/lib/store";

describe("COMMODVS catalogue after the design reset", () => {
  it("preserves original product IDs and adds signature outerwear", () => {
    const ids = allProducts.map((p) => p.id);
    for (const id of [
      "cl-signature-polo",
      "cl-oxford-shirt",
      "cl-fine-gauge-knit",
      "cl-everyday-trouser",
      "im-cashmere-overcoat",
      "im-double-breasted-blazer",
      "im-cashmere-crewneck",
      "im-leather-weekender",
      "cl-column-coat",
      "cl-atelier-overcoat",
    ]) {
      expect(ids).toContain(id);
    }
    expect(catalog.house).toHaveLength(29);
    expect(catalog.imperial).toHaveLength(4);
  });

  it("keeps the main line in the $300 to $1,500 band", () => {
    for (const p of catalog.house) {
      expect(p.price).toBeGreaterThanOrEqual(300);
      expect(p.price).toBeLessThanOrEqual(1500);
    }
  });

  it("keeps Imperial clearly above the main line", () => {
    for (const p of catalog.imperial) {
      expect(p.price).toBeGreaterThan(1500);
    }
  });

  it("excludes Imperial from the house collection and gender pages", () => {
    for (const slug of ["house", "women", "men", "outerwear", "new-in", "layering", "ready-to-wear", "shoes", "dresses", "denim", "skirts", "swimwear", "blazers", "sweaters", "hoodies", "boots", "sneakers", "tshirts", "loafers"]) {
      const page = shopPages[slug];
      expect(page).toBeDefined();
      const results = allProducts.filter(page!.filter);
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((p) => p.collection === "house")).toBe(true);
    }
  });

  it("keeps Imperial exclusive to Imperial destinations", () => {
    for (const slug of ["imperial", "imperial-outerwear", "cashmere", "leather"]) {
      const page = shopPages[slug];
      expect(page).toBeDefined();
      const results = allProducts.filter(page!.filter);
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((p) => p.collection === "imperial")).toBe(true);
    }
  });

  it("gives every navigation destination real products", () => {
    for (const item of navItems) {
      const page = shopPages[item.slug];
      expect(page, item.slug).toBeDefined();
      expect(allProducts.filter(page!.filter).length, item.slug).toBeGreaterThan(0);
    }
    for (const menu of Object.values(megaMenus)) {
      for (const group of menu.groups) {
        for (const link of group.links) {
          if (link.house) continue;
          const page = shopPages[link.slug];
          expect(page, link.slug).toBeDefined();
          expect(allProducts.filter(page!.filter).length, link.slug).toBeGreaterThan(0);
        }
      }
    }
  });

  it("has ready-to-wear and shoes in the main band, Imperial excluded", () => {
    for (const slug of ["ready-to-wear", "women-ready-to-wear", "men-ready-to-wear"]) {
      const results = allProducts.filter(shopPages[slug]!.filter);
      expect(results.length, slug).toBeGreaterThan(2);
      expect(results.every((p) => p.category !== "shoes")).toBe(true);
    }
    for (const slug of ["shoes", "women-shoes", "men-shoes", "boots", "sneakers", "loafers", "runners", "footwear"]) {
      const results = allProducts.filter(shopPages[slug]!.filter);
      expect(results.length, slug).toBeGreaterThan(0);
      expect(results.every((p) => p.category === "shoes" && p.price >= 300 && p.price <= 1500)).toBe(true);
    }
    expect(navItems.map((i) => i.slug)).toEqual(["women", "men", "outerwear", "imperial"]);
    // Ready-to-Wear and Shoes are headers inside Women/Men, not top-level.
    for (const gender of ["women", "men"]) {
      const titles = megaMenus[gender]!.groups.map((g) => g.title);
      expect(titles).toContain("Ready-to-Wear");
      expect(titles).toContain("Shoes");
      expect(titles).not.toContain("Footwear");
    }
    expect(megaMenus["outerwear"]!.groups.map((g) => g.title)).toEqual([
      "Women's Outerwear",
      "Men's Outerwear",
      "The House",
    ]);
  });

  it("has men's and women's signature outerwear", () => {
    expect(allProducts.filter(shopPages["men-outerwear"]!.filter).length).toBeGreaterThan(0);
    expect(allProducts.filter(shopPages["women-outerwear"]!.filter).length).toBeGreaterThan(0);
  });
});

describe("Search", () => {
  it("does not match women when searching men", () => {
    const results = searchCatalog("men");
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((p) => p.gender !== "women")).toBe(true);
  });

  it("narrows on multi-word queries", () => {
    const results = searchCatalog("women coat");
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((p) => p.gender === "women")).toBe(true);
    expect(searchCatalog("women blazer")).toHaveLength(0);
  });

  it("finds coats by synonym", () => {
    expect(searchCatalog("coat").length).toBeGreaterThan(0);
  });
});

describe("Cart storage validation", () => {
  it("drops invalid lines and merges duplicates", () => {
    const cart = sanitizeCart([
      { productId: "cl-signature-polo", size: "M", colour: "Navy", qty: 1 },
      { productId: "cl-signature-polo", size: "M", colour: "Navy", qty: 2 },
      { productId: "cl-signature-polo", size: "XXL", colour: "Navy", qty: 1 },
      { productId: "cl-signature-polo", size: "M", colour: "Pink", qty: 1 },
      { productId: "missing", size: "M", colour: "Navy", qty: 1 },
      { productId: "cl-oxford-shirt", size: "M", colour: "White", qty: Number.NaN },
      { productId: "cl-oxford-shirt", size: "M", colour: "White", qty: -3 },
      { productId: "cl-oxford-shirt", size: "M", colour: "White", qty: 2.9 },
      "garbage",
      null,
    ]);
    expect(cart).toEqual([
      { productId: "cl-signature-polo", size: "M", colour: "Navy", qty: 3 },
      { productId: "cl-oxford-shirt", size: "M", colour: "White", qty: 2 },
    ]);
  });

  it("rejects non-array storage", () => {
    expect(sanitizeCart({})).toEqual([]);
    expect(sanitizeCart("[]")).toEqual([]);
  });
});
