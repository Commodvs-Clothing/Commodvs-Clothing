import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { formatCAD, type Product } from "@/data/catalog";
import { ProductQuickAdd } from "./ProductQuickAdd";

export function ProductCard({ product }: { product: Product }) {
  const [quick, setQuick] = useState(false);
  return (
    <article className="group">
      <div className="relative overflow-hidden bg-muted">
        <Link to="/product/$id" params={{ id: product.id }} aria-label={product.name}>
          <img
            src={product.images[0]}
            alt={product.imageAlt}
            width={768}
            height={960}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-opacity duration-700 group-hover:opacity-0"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt=""
              aria-hidden
              width={768}
              height={960}
              loading="lazy"
              className="absolute inset-0 aspect-[4/5] h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}
        </Link>
        {product.labels?.[0] && (
          <span className="absolute left-3 top-3 bg-paper/90 px-2 py-1 text-xs font-normal text-ink">
            {product.labels[0]}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          className="text-sm leading-snug underline-offset-4 hover:underline"
        >
          {product.name}
        </Link>
        <p className="shrink-0 text-sm">{formatCAD(product.price)} CAD</p>
      </div>
      {product.colours.length > 1 && (
        <ul className="mt-2.5 flex gap-1.5" aria-label="Available colours">
          {product.colours.map((c) => (
            <li
              key={c.name}
              title={c.name}
              className="h-3 w-3 rounded-full border border-border"
              style={{ backgroundColor: c.swatch }}
            >
              <span className="sr-only">{c.name}</span>
            </li>
          ))}
        </ul>
      )}
      {/* Always visible, including touch: no invisible overlay intercepts taps. */}
      <div className="mt-3">
        {quick ? (
          <ProductQuickAdd product={product} onDone={() => setQuick(false)} />
        ) : (
          <button onClick={() => setQuick(true)} aria-expanded={false} className="cta">
            Quick Add <span aria-hidden>+</span>
          </button>
        )}
      </div>
    </article>
  );
}
