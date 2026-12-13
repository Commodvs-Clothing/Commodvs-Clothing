import { X } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/data/catalog";
import { useStore } from "@/lib/store";

/** Quick add with an explicit colour choice, then size. */
export function ProductQuickAdd({ product, onDone }: { product: Product; onDone: () => void }) {
  const { add } = useStore();
  const [colour, setColour] = useState(product.colours[0]?.name ?? "");
  return (
    <div className="border border-border bg-paper p-4 text-ink">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-normal">Colour: {colour}</p>
        <button aria-label="Close quick add" onClick={onDone}>
          <X className="h-4 w-4" strokeWidth={1.25} />
        </button>
      </div>
      <div className="mb-4 flex gap-2">
        {product.colours.map((c) => (
          <button
            key={c.name}
            aria-label={`Colour ${c.name}`}
            aria-pressed={colour === c.name}
            title={c.name}
            onClick={() => setColour(c.name)}
            className={`h-7 w-7 rounded-full border ${
              colour === c.name
                ? "ring-1 ring-ink ring-offset-2 ring-offset-paper"
                : "border-border"
            }`}
            style={{ backgroundColor: c.swatch }}
          />
        ))}
      </div>
      <p className="mb-2 text-sm font-normal">Select size to add</p>
      <div className="flex flex-wrap gap-1.5">
        {product.sizes.map((s) => (
          <button
            key={s}
            onClick={() => {
              add({ productId: product.id, size: s, colour, qty: 1 });
              onDone();
            }}
            className="min-w-11 border border-input px-2.5 py-2 text-sm hover:border-ink hover:bg-ink hover:text-paper"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
