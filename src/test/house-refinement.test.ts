import { describe, expect, it } from "vitest";
import { allProducts, catalog, matchesMenuCategory, shopPages } from "@/data/catalog";
import { megaMenus } from "@/data/navigation";
import { campaignOverlapsHeader } from "@/lib/campaign-header";

describe("Unified house catalog", () => {
  it("preserves all eight products, with four house and four Imperial pieces", () => {
    expect(allProducts).toHaveLength(8);
    expect(catalog.house).toHaveLength(4);
    expect(catalog.imperial).toHaveLength(4);
    expect(allProducts.map(p => p.id)).toContain("cl-signature-polo");
    expect(allProducts.map(p => p.id)).toContain("im-leather-weekender");
  });
  it("includes both former everyday and premium pieces in main browsing", () => {
    const page = shopPages["house"];
    expect(page).toBeDefined();
    expect(page ? allProducts.filter(page.filter).length : 0).toBe(8);
  });
  it("keeps Imperial exclusive to its four products", () => {
    const page = shopPages["imperial"];
    expect(page ? allProducts.filter(page.filter).map(p => p.collection) : []).toEqual(["imperial", "imperial", "imperial", "imperial"]);
  });
  it("creates a real destination for every menu shopping link", () => {
    for (const menu of Object.values(megaMenus)) for (const group of menu.groups) for (const link of group.links) {
      if (!link.house) expect(shopPages[link.slug]).toBeDefined();
    }
  });
  it("keeps menswear out of women's category results", () => {
    const polo = allProducts.find(p => p.id === "cl-signature-polo");
    expect(polo && matchesMenuCategory(polo, "women", "The Latest Collection")).toBe(false);
  });
});
describe("Campaign header boundary", () => {
  it("uses white campaign appearance while the hero extends below the header", () => {
    expect(campaignOverlapsHeader(-300, 400, 130)).toBe(true);
  });
  it("uses solid appearance when the hero bottom reaches the header bottom", () => {
    expect(campaignOverlapsHeader(-600, 130, 130)).toBe(false);
  });
});