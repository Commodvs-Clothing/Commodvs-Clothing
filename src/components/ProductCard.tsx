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
          <img src={product.images[0]} alt={product.name} width={768} height={960} loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-opacity duration-700 group-hover:opacity-0" />
          {product.images[1] && (
            <img src={product.images[1]} alt="" aria-hidden width={768} height={960} loading="lazy"
              className="absolute inset-0 aspect-[4/5] h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          )}
        </Link>
        {product.labels?.[0] && (
          <span className="eyebrow absolute left-3 top-3 text-[0.6rem]">{product.labels[0]}</span>
        )}
        <div className={`absolute inset-x-0 bottom-0 transition-all duration-500 ${quick ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100"}`}>
          {quick ? (
            <ProductQuickAdd product={product} onDone={() => setQuick(false)} />
          ) : (
            <button onClick={() => setQuick(true)} className="btn btn-solid w-full min-h-11">Quick Add</button>
          )}
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <Link to="/product/$id" params={{ id: product.id }} className="text-[0.8rem] leading-snug hover:text-espresso">{product.name}</Link>
        <p className="shrink-0 text-[0.8rem]">{formatCAD(product.price)}</p>
      </div>
      {product.colours.length > 1 && (
        <ul className="mt-2.5 flex gap-1.5" aria-label="Available colours">
          {product.colours.map((c) => (
            <li key={c.name} title={c.name} className="h-2.5 w-2.5 rounded-full border border-border" style={{ backgroundColor: c.swatch }}>
              <span className="sr-only">{c.name}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
