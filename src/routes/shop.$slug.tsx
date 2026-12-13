import { createFileRoute, Link, notFound } from "@tanstack/react-router";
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
      {
        title: loaderData ? `${loaderData.title} | COMMODVS` : "Collection | COMMODVS",
      },
      {
        name: "description",
        content: loaderData
          ? `${loaderData.title} at COMMODVS. Architectural outerwear and the layering wardrobe, without the heritage markup.`
          : "Shop COMMODVS.",
      },
      {
        property: "og:title",
        content: loaderData ? `${loaderData.title} | COMMODVS` : "COMMODVS",
      },
      {
        property: "og:description",
        content:
          loaderData?.slug === "imperial"
            ? "COMMODVS Imperial. The ultra-luxury branch of the house, without restraint."
            : "Tailored for sub-zero. No patch, no bulky logo. The cut is the logo.",
      },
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
  const imperial = slug.startsWith("imperial") || ["cashmere", "leather"].includes(slug);
  return (
    <div className={imperial ? "bg-espresso text-paper" : ""}>
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-16 md:py-24">
        <nav
          aria-label="Breadcrumb"
          className={`text-sm ${imperial ? "text-paper/60" : "text-muted-foreground"}`}
        >
          <Link to="/" className="underline-offset-4 hover:underline">
            Home
          </Link>
          {" / "}
          {imperial ? (
            <Link
              to="/shop/$slug"
              params={{ slug: "imperial" }}
              className="underline-offset-4 hover:underline"
            >
              COMMODVS Imperial
            </Link>
          ) : (
            <Link
              to="/shop/$slug"
              params={{ slug: "house" }}
              className="underline-offset-4 hover:underline"
            >
              COMMODVS
            </Link>
          )}
        </nav>
        <p className={`eyebrow mt-10 ${imperial ? "text-paper/60" : "text-muted-foreground"}`}>
          {eyebrow}
        </p>
        <h1 className="display mt-4 max-w-3xl text-5xl md:text-6xl">{title}</h1>
        <p
          className={`body-copy mt-6 max-w-xl ${
            imperial ? "text-paper/75" : "text-muted-foreground"
          }`}
        >
          {page.intro}
        </p>
        <p className={`mt-6 text-sm ${imperial ? "text-paper/60" : "text-muted-foreground"}`}>
          {products.length} {products.length === 1 ? "piece" : "pieces"} · Prices in CAD,
          illustrative for preview
        </p>
        <div className="mt-14">
          {products.length ? (
            <ProductGrid products={products} />
          ) : (
            <div className="max-w-md">
              <p className="display text-3xl">Nothing here yet.</p>
              <p
                className={`body-copy mt-4 ${imperial ? "text-paper/75" : "text-muted-foreground"}`}
              >
                This edit is still being prepared by the house.
              </p>
              <Link
                to="/shop/$slug"
                params={{ slug: imperial ? "imperial" : "outerwear" }}
                className="cta mt-7"
              >
                {imperial ? "Enter Imperial" : "Discover Outerwear"} <span aria-hidden>&gt;</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
