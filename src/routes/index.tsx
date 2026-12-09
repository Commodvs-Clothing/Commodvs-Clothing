import { createFileRoute, Link } from "@tanstack/react-router";
import { CampaignHero, CollectionCampaign } from "@/components/CampaignHero";
import { CategoryTiles } from "@/components/CategoryTiles";
import { ProductGrid } from "@/components/ProductGrid";
import { Newsletter } from "@/components/Newsletter";
import { allProducts } from "@/data/catalog";
import editorial from "@/assets/editorial-house.jpg";
import season from "@/assets/season.jpg";
import tKnit from "@/assets/t-knit.jpg";
import tOuterwear from "@/assets/t-outerwear.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "COMMODVS — Timeless design. A higher standard of everyday." },
      { name: "description", content: "COMMODVS is a Canadian fashion house. Shop the COMMODVS collection and the exclusive COMMODVS Imperial edit." },
      { property: "og:title", content: "COMMODVS — The House" },
      { property: "og:description", content: "Timeless design. A higher standard of everyday. Explore the house and its exclusive Imperial collection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function SelectedPieces() {
  return (
    <section id="selected-pieces" className="mx-auto max-w-[1600px] scroll-mt-40 px-6 pb-24 md:px-16">
      <div className="mb-12 flex items-end justify-between">
        <h2 className="eyebrow">Selected Pieces</h2>
        <Link to="/shop/$slug" params={{ slug: "house" }} className="link-underline">View All Pieces</Link>
      </div>
      <div className="animate-fade-soft"><ProductGrid products={allProducts} /></div>
    </section>
  );
}

function Home() {
  return (
    <>
      <CampaignHero />
      <CollectionCampaign />
      <CategoryTiles />
      <SelectedPieces />

      <section className="bg-paper">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-24 md:px-16 md:py-28">
          <img src={editorial} alt="COMMODVS editorial" width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <div className="max-w-md">
            <p className="eyebrow text-muted-foreground">The House of COMMODVS</p>
            <h2 className="display mt-6 text-5xl md:text-6xl">Made for the Long View.</h2>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">We believe great style is never confined to a season. COMMODVS brings together considered design, enduring silhouettes and a modern perspective on luxury.</p>
            <Link to="/house/$slug" params={{ slug: "philosophy" }} className="link-underline mt-10 inline-block">Discover Our Philosophy</Link>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <div className="bg-stone/60 px-6 py-16 md:px-16 md:py-24">
          <img src={tKnit} alt="COMMODVS" width={768} height={1024} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <p className="eyebrow mt-10 text-muted-foreground">COMMODVS</p>
          <h3 className="display mt-4 text-4xl">Everyday, considered.</h3>
          <p className="mt-4 text-sm text-muted-foreground">Timeless essentials for the wardrobe you live in.</p>
          <Link to="/shop/$slug" params={{ slug: "house" }} className="btn btn-outline mt-8">Explore the Collection</Link>
        </div>
        <div className="bg-espresso px-6 py-16 text-ivory md:px-16 md:py-24">
          <img src={tOuterwear} alt="COMMODVS Imperial" width={768} height={1024} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <p className="eyebrow mt-10 text-gold">COMMODVS Imperial</p>
          <h3 className="display mt-4 text-4xl">Exceptional, by design.</h3>
          <p className="mt-4 text-sm opacity-80">Elevated pieces defined by material, silhouette and detail.</p>
          <Link to="/shop/$slug" params={{ slug: "imperial" }} className="btn btn-outline-light mt-8">Discover Imperial</Link>
        </div>
      </section>

      <section className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <img src={season} alt="The season, considered" width={1920} height={912} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/30" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-paper">
          <p className="eyebrow">The Season, Considered</p>
          <h2 className="display mt-6 max-w-2xl text-5xl md:text-6xl">New perspectives on enduring forms.</h2>
          <Link to="/shop/$slug" params={{ slug: "new-arrivals" }} className="btn btn-light mt-10">Explore New Arrivals</Link>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
