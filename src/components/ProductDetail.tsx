import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { allProducts, formatCAD, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { ProductGrid } from "./ProductGrid";

export function ProductDetail({ product }: { product: Product }) {
  const { add } = useStore();
  const [colour, setColour] = useState(product.colours[0]?.name ?? "");
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] ?? null : null);
  const [err, setErr] = useState(false);
  const related = allProducts.filter((p) => p.collection === product.collection && p.id !== product.id).slice(0, 4);
  const coll = product.collection === "house" ? "COMMODVS" : "COMMODVS Imperial";
  return (
    <>
      <div className="mx-auto grid max-w-[1600px] gap-10 px-0 md:grid-cols-[1.4fr_1fr] md:gap-16 md:px-16 md:py-10">
        <div className="grid gap-2 md:grid-cols-2">
          {product.images.map((src, i) => (
            <img key={src} src={src} alt={i === 0 ? product.name : `${product.name}, styled`} width={768} height={960}
              loading={i === 0 ? "eager" : "lazy"} className="aspect-[4/5] w-full object-cover" />
          ))}
        </div>
        <div className="px-6 md:sticky md:top-40 md:self-start md:px-0">
          <nav aria-label="Breadcrumb" className="eyebrow text-[0.6rem] text-muted-foreground">
            <Link to="/">Home</Link> / <Link to="/shop/$slug" params={{ slug: product.collection }}>{coll}</Link>
          </nav>
          {product.labels?.[0] && <p className="eyebrow mt-6 text-[0.6rem]">{product.labels[0]}</p>}
          <h1 className="display mt-3 text-4xl md:text-5xl">{product.name}</h1>
          <p className="mt-4 text-sm">{formatCAD(product.price)} CAD</p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          <fieldset className="mt-8">
            <legend className="eyebrow text-[0.6rem]">Colour — {colour}</legend>
            <div className="mt-3 flex gap-2">
              {product.colours.map((c) => (
                <button key={c.name} aria-label={c.name} aria-pressed={colour === c.name} onClick={() => setColour(c.name)}
                  className={`h-7 w-7 rounded-full border ${colour === c.name ? "ring-1 ring-ink ring-offset-2 ring-offset-ivory" : "border-border"}`}
                  style={{ backgroundColor: c.swatch }} />
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-8">
            <legend className="eyebrow text-[0.6rem]">Size</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} aria-pressed={size === s} onClick={() => { setSize(s); setErr(false); }}
                  className={`min-w-12 border px-3 py-2.5 text-xs ${size === s ? "border-ink bg-ink text-paper" : "border-input hover:border-ink"}`}>{s}</button>
              ))}
            </div>
            {err && <p role="alert" className="mt-2 text-xs text-destructive">Please select a size.</p>}
          </fieldset>
          <button className="btn btn-solid mt-10 w-full"
            onClick={() => size ? add({ productId: product.id, size, colour, qty: 1 }) : setErr(true)}>
            Add to Bag
          </button>
          <details className="mt-10 border-t border-border py-4 text-sm">
            <summary className="eyebrow cursor-pointer text-[0.65rem]">Details</summary>
            <p className="mt-3 text-muted-foreground">Sample product. Materials, composition and care details will be added with verified product data.</p>
          </details>
          <details className="border-y border-border py-4 text-sm">
            <summary className="eyebrow cursor-pointer text-[0.65rem]">Shipping & Returns</summary>
            <p className="mt-3 text-muted-foreground">Shipping and returns information will be published here.</p>
          </details>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mx-auto max-w-[1600px] px-6 py-20 md:px-16">
          <h2 className="eyebrow mb-10 text-center">More from {coll}</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
}
