import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/ProductGrid";
import { allProducts, shopPages } from "@/data/catalog";
import { ImperialCollection } from "@/components/ImperialCollection";

export const Route = createFileRoute("/shop/$slug")({
  loader: ({ params }) => {
    const page = shopPages[params.slug];
    if (!page) throw notFound();
    return { slug: params.slug, title: page.title, eyebrow: page.eyebrow };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.eyebrow === "Women" || loaderData.eyebrow === "Men" || loaderData.eyebrow === "Accessories" ? `${loaderData.eyebrow} — ` : ""}${loaderData.title} — COMMODVS` : "Collection — COMMODVS" },
      { name: "description", content: loaderData ? `Explore ${loaderData.eyebrow}: ${loaderData.title} at COMMODVS.` : "Shop COMMODVS." },
      { property: "og:title", content: loaderData ? `${loaderData.eyebrow}: ${loaderData.title} — COMMODVS` : "COMMODVS" },
      { property: "og:description", content: loaderData?.slug === "imperial" ? "An Exceptional Expression. Discover the exclusive COMMODVS Imperial collection." : `Explore ${loaderData?.title ?? "the collection"} at COMMODVS. Timeless design. A higher standard of everyday.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { slug, title, eyebrow } = Route.useLoaderData();
  const page = shopPages[slug];
  if (!page) return null;
  if (slug === "imperial") return <ImperialCollection />;
  const products = allProducts.filter(page.filter);
  return (
    <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-16 md:py-20">
      <p className="eyebrow text-center text-muted-foreground">{eyebrow}</p>
      <h1 className="display mt-4 text-center text-5xl md:text-6xl">{title}</h1>
      <p className="mt-4 text-center text-xs text-muted-foreground">{products.length} pieces</p>
      <div className="mt-14">
        {products.length ? <ProductGrid products={products} /> : <div className="mx-auto max-w-sm text-center"><p className="font-serif text-2xl">The edit is being prepared.</p><p className="mt-4 text-sm text-muted-foreground">No pieces are currently available in this category.</p><Button asChild variant="house" className="link-underline mt-7 h-auto p-0"><Link to="/shop/$slug" params={{ slug: page.eyebrow === "Women" ? "women" : page.eyebrow === "Men" ? "men" : "accessories" }}>Explore {page.eyebrow}</Link></Button></div>}
      </div>
    </div>
  );
}
