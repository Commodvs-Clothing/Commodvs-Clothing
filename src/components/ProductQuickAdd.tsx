import { X } from "lucide-react";
import type { Product } from "@/data/catalog";
import { useStore } from "@/lib/store";

export function ProductQuickAdd({ product, onDone }: { product: Product; onDone: () => void }) {
  const { add } = useStore();
  return (
    <div className="bg-ivory/95 p-4 backdrop-blur-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="eyebrow text-[0.6rem]">Select Size</p>
        <button aria-label="Close quick add" onClick={onDone}><X className="h-3.5 w-3.5" strokeWidth={1.25} /></button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {product.sizes.map((s) => (
          <button key={s} onClick={() => { add({ productId: product.id, size: s, colour: product.colours[0]!.name, qty: 1 }); onDone(); }}
            className="min-w-10 border border-input px-2.5 py-2 text-[0.7rem] hover:border-ink hover:bg-ink hover:text-paper">
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
