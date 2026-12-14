import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { allProducts, formatCAD, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { ProductGrid } from "./ProductGrid";

/**
 * Product page flow (reference: luxury PDP behaviour, e.g. Prada):
 * desktop left column is a vertical stack of images that scrolls with the
 * page while the right buy panel stays sticky/static. Once the last image
 * ends, the whole page scrolls on into item information, model and fit
 * details, then recommended products. Mobile: swipeable gallery on top,
 * buy panel below, sticky add-to-bag bar at the bottom.
 */

const MATERIALS: Record<string, string> = {
  outerwear:
    "Technical shell cloth with a tailored wool-blend body. Exact composition to be confirmed with verified product data.",
  knitwear: "Dense knit yarns chosen for weight and recovery. Exact composition to be confirmed.",
  cashmere: "Fine cashmere knit. Exact composition to be confirmed with verified product data.",
  tailoring: "Tailored cloth with a structured shoulder and clean lining. Composition to be confirmed.",
  blazers: "Tailored cloth with a structured shoulder and clean lining. Composition to be confirmed.",
  tshirts: "Heavyweight cotton jersey, loose through the body. Exact weight to be confirmed.",
  sweatshirts: "Heavyweight brushed fleece. Exact composition to be confirmed.",
  hoodies: "Heavyweight brushed fleece with a structured hood. Exact composition to be confirmed.",
  polo: "Dense pique cotton with a clean collar. Exact composition to be confirmed.",
  shirts: "Crisp cotton shirting with a tailored collar. Exact composition to be confirmed.",
  denim: "Heavyweight denim with a clean, dark finish. Exact composition to be confirmed.",
  dresses: "Structured knit with a clean, architectural line. Exact composition to be confirmed.",
  skirts: "Tailored cloth with a pleated finish. Exact composition to be confirmed.",
  shorts: "Tailored cloth, cut to hold its line. Exact composition to be confirmed.",
  swimwear: "Quick-drying technical swim cloth. Exact composition to be confirmed.",
  shoes: "Leather uppers with a finished sole unit. Exact materials to be confirmed.",
  leather: "Full-grain leather with finished edges. Exact materials to be confirmed.",
};

const CARE: Record<string, string> = {
  shoes: "Wipe clean with a soft cloth. Rest between wears and keep away from direct heat.",
  leather: "Wipe clean with a soft cloth. Condition occasionally and store away from direct heat.",
  swimwear: "Rinse after use and dry flat away from direct sunlight.",
  knitwear: "Fold to store. Gentle wash or dry clean as the final care label directs.",
  cashmere: "Fold to store. Gentle wash or dry clean as the final care label directs.",
};

function modelNote(product: Product): string {
  if (product.gender === "women")
    return "Illustrative fit reference: model is 5 ft 9 in and wears size S. Final fit notes will be published with verified product photography.";
  if (product.gender === "men")
    return "Illustrative fit reference: model is 6 ft 1 in and wears size M. Final fit notes will be published with verified product photography.";
  return "Illustrative fit reference: shown in a regular fit. Final fit notes will be published with verified product photography.";
}

export function ProductDetail({ product }: { product: Product }) {
  const { add } = useStore();
  const [colour, setColour] = useState(product.colours[0]?.name ?? "");
  const [size, setSize] = useState<string | null>(
    product.sizes.length === 1 ? (product.sizes[0] ?? null) : null,
  );
  const [err, setErr] = useState(false);

  const imperial = product.collection === "imperial";
  const coll = imperial ? "COMMODVS Imperial" : "COMMODVS";
  const genderLabel =
    product.gender === "women" ? "Women" : product.gender === "men" ? "Men" : null;

  // Recommended: same collection only (Imperial recommends Imperial),
  // same gender and category first.
  const related = allProducts
    .filter((p) => p.collection === product.collection && p.id !== product.id)
    .sort((a, b) => {
      const score = (p: Product) =>
        (p.gender === product.gender ? 2 : 0) + (p.category === product.category ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, 4);

  // Gallery: the product images, then detail crops of the same photography
  // so the left column has a real scroll length. No external imagery.
  const gallery = [
    ...product.images.map((src, i) => ({
      src,
      alt: i === 0 ? product.imageAlt : `${product.name}, styled view`,
      crop: "",
    })),
    ...product.images.map((src) => ({
      src,
      alt: `${product.name}, detail view`,
      crop: "scale-[1.6] object-[50%_30%]",
    })),
  ];

  const addToBag = () =>
    size ? add({ productId: product.id, size, colour, qty: 1 }) : setErr(true);

  return (
    <>
      <div className="mx-auto grid max-w-[1600px] md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:px-16 md:py-12 lg:gap-24">
        {/* Left: scrolling image column (swipeable row on mobile) */}
        <div
          className="flex snap-x snap-mandatory gap-2 overflow-x-auto md:snap-none md:flex-col md:overflow-visible"
          aria-label={`${product.name} images`}
        >
          {gallery.map((img, i) => (
            <figure
              key={`${img.src}-${i}`}
              className="w-[88vw] shrink-0 snap-center overflow-hidden md:w-full"
            >
              <img
                src={img.src}
                alt={img.alt}
                width={960}
                height={1200}
                loading={i === 0 ? "eager" : "lazy"}
                className={`aspect-[4/5] w-full object-cover ${img.crop}`}
              />
            </figure>
          ))}
        </div>

        {/* Right: sticky buy panel, static while images scroll */}
        <div className="px-6 pb-28 pt-8 md:sticky md:top-28 md:max-h-[calc(100vh-8rem)] md:self-start md:overflow-y-auto md:px-0 md:pb-4 md:pt-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <Link to="/" className="underline-offset-4 hover:underline">
              Home
            </Link>
            {" / "}
            <Link
              to="/shop/$slug"
              params={{ slug: product.collection }}
              className="underline-offset-4 hover:underline"
            >
              {coll}
            </Link>
            {genderLabel && !imperial && (
              <>
                {" / "}
                <Link
                  to="/shop/$slug"
                  params={{ slug: product.gender }}
                  className="underline-offset-4 hover:underline"
                >
                  {genderLabel}
                </Link>
              </>
            )}
          </nav>
          {product.labels?.[0] && (
            <p className="eyebrow mt-8 text-muted-foreground">{product.labels[0]}</p>
          )}
          <h1 className="display mt-3 text-4xl md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-base">{formatCAD(product.price)} CAD</p>
          <p className="body-copy mt-6 max-w-md text-muted-foreground">{product.description}</p>
          {product.spec && (
            <p className="body-copy mt-4 max-w-md border-l border-ink pl-4">{product.spec}</p>
          )}

          <fieldset className="mt-10">
            <legend className="text-sm font-normal">Colour: {colour}</legend>
            <div className="mt-3 flex gap-2">
              {product.colours.map((c) => (
                <button
                  key={c.name}
                  aria-label={c.name}
                  aria-pressed={colour === c.name}
                  title={c.name}
                  onClick={() => setColour(c.name)}
                  className={`h-8 w-8 rounded-full border ${
                    colour === c.name
                      ? "ring-1 ring-ink ring-offset-2 ring-offset-ivory"
                      : "border-border"
                  }`}
                  style={{ backgroundColor: c.swatch }}
                />
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-8">
            <legend className="text-sm font-normal">Size</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  aria-pressed={size === s}
                  onClick={() => {
                    setSize(s);
                    setErr(false);
                  }}
                  className={`min-w-12 border px-3 py-2.5 text-sm ${
                    size === s ? "border-ink bg-ink text-paper" : "border-input hover:border-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {err && (
              <p role="alert" className="mt-2 text-sm text-destructive">
                Please select a size.
              </p>
            )}
          </fieldset>
          <button className="btn btn-solid mt-10 w-full" onClick={addToBag}>
            Add to Bag
          </button>
          <p className="mt-3 text-sm text-muted-foreground">
            Preview only. No payment is connected and no order will be placed.
          </p>
          <details className="mt-10 border-t border-border py-4">
            <summary className="cursor-pointer text-sm font-normal">Details and Standard</summary>
            <p className="body-copy mt-3 text-muted-foreground">
              {product.spec ??
                "Materials, composition and care will be published with verified product data. Prices on this preview are illustrative."}
            </p>
          </details>
          <details className="border-y border-border py-4">
            <summary className="cursor-pointer text-sm font-normal">Shipping and Returns</summary>
            <p className="body-copy mt-3 text-muted-foreground">
              Interim information is on the{" "}
              <Link
                to="/house/$slug"
                params={{ slug: "shipping" }}
                className="underline underline-offset-4"
              >
                shipping page
              </Link>{" "}
              and{" "}
              <Link
                to="/house/$slug"
                params={{ slug: "returns" }}
                className="underline underline-offset-4"
              >
                returns page
              </Link>
              . Final policy will be confirmed before launch.
            </p>
          </details>
        </div>
      </div>

      {/* After the last image: the whole page scrolls on */}
      <section className="mx-auto max-w-[1600px] border-t border-border px-6 py-16 md:px-16 md:py-24">
        <p className="eyebrow text-muted-foreground">The Piece</p>
        <h2 className="display mt-3 text-3xl md:text-4xl">About this piece</h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="body-copy max-w-xl text-muted-foreground">{product.description}</p>
            {product.spec && (
              <p className="body-copy mt-6 max-w-xl border-l border-ink pl-4">{product.spec}</p>
            )}
            <p className="body-copy mt-6 max-w-xl text-muted-foreground">
              Outerwear led, every piece built with weight. Prices and specifications on this
              preview are illustrative until the house confirms them.
            </p>
          </div>
          <dl className="grid content-start gap-0 text-sm">
            {[
              ["Collection", coll],
              ...(genderLabel ? [["For", genderLabel] as [string, string]] : []),
              ["Colours", product.colours.map((c) => c.name).join(", ")],
              ["Sizes", product.sizes.join(", ")],
              [
                "Materials",
                MATERIALS[product.category] ??
                  "Exact composition to be confirmed with verified product data.",
              ],
              [
                "Care",
                CARE[product.category] ??
                  "Follow the final care label. Care guidance will be confirmed before launch.",
              ],
            ].map(([term, value]) => (
              <div
                key={term}
                className="grid grid-cols-[8rem_1fr] gap-4 border-t border-border py-4 last:border-b"
              >
                <dt className="font-semibold text-ink">{term}</dt>
                <dd className="text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] border-t border-border px-6 py-16 md:px-16 md:py-24">
        <p className="eyebrow text-muted-foreground">Fit</p>
        <h2 className="display mt-3 text-3xl md:text-4xl">Model and fit</h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
          <figure className="overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.imageAlt}
              width={960}
              height={1200}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </figure>
          <div className="content-start">
            <p className="body-copy max-w-xl text-muted-foreground">{modelNote(product)}</p>
            <p className="body-copy mt-6 max-w-xl text-muted-foreground">
              Cut with room to layer. If you are between sizes, the house recommends the larger
              size for outerwear and tailoring, and your regular size for knitwear and essentials.
              A verified size guide will be published before launch.
            </p>
            <p className="body-copy mt-6 max-w-xl text-muted-foreground">
              Shown in {product.colours[0]?.name}. Colour may vary slightly from screen to cloth.
            </p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1600px] border-t border-border px-6 py-16 pb-28 md:px-16 md:py-24 md:pb-24">
          <p className="eyebrow text-muted-foreground">{coll}</p>
          <h2 className="display mb-12 mt-3 text-3xl md:text-4xl">Recommended</h2>
          <ProductGrid products={related} />
        </section>
      )}

      {/* Mobile sticky add-to-bag bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-4 border-t border-border bg-paper px-6 py-3 md:hidden">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{product.name}</p>
          <p className="text-sm text-muted-foreground">
            {formatCAD(product.price)} CAD{size ? ` · Size ${size}` : ""}
          </p>
        </div>
        <button className="btn btn-solid ml-auto shrink-0 px-6" onClick={addToBag}>
          Add to Bag
        </button>
      </div>
    </>
  );
}
