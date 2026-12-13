import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { allProducts, formatCAD, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { ProductGrid } from "./ProductGrid";

export function ProductDetail({ product }: { product: Product }) {
  const { add } = useStore();
  const [colour, setColour] = useState(product.colours[0]?.name ?? "");
  const [size, setSize] = useState<string | null>(
    product.sizes.length === 1 ? (product.sizes[0] ?? null) : null,
  );
  const [err, setErr] = useState(false);
  const related = allProducts
    .filter((p) => p.collection === product.collection && p.id !== product.id)
    .slice(0, 4);
  const imperial = product.collection === "imperial";
  const coll = imperial ? "COMMODVS Imperial" : "COMMODVS";
  const genderLabel =
    product.gender === "women" ? "Women" : product.gender === "men" ? "Men" : null;
  return (
    <>
      <div className="mx-auto grid max-w-[1600px] gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16 md:px-16 md:py-12">
        <div className="grid gap-2 md:grid-cols-2">
          {product.images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={i === 0 ? product.imageAlt : `${product.name}, styled view`}
              width={768}
              height={960}
              loading={i === 0 ? "eager" : "lazy"}
              className="aspect-[4/5] w-full object-cover"
            />
          ))}
        </div>
        <div className="px-6 pb-16 md:sticky md:top-28 md:self-start md:px-0 md:pb-0">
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
          <button
            className="btn btn-solid mt-10 w-full"
            onClick={() =>
              size ? add({ productId: product.id, size, colour, qty: 1 }) : setErr(true)
            }
          >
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
      {related.length > 0 && (
        <section className="mx-auto max-w-[1600px] px-6 py-20 md:px-16 md:py-28">
          <h2 className="display mb-12 text-3xl md:text-4xl">More from {coll}</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
}
