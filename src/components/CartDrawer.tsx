import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { useCallback, useRef } from "react";
import { formatCAD, getProduct } from "@/data/catalog";
import { lineKey, useStore } from "@/lib/store";
import { useOverlay } from "@/lib/use-overlay";

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, remove, subtotal, count } = useStore();
  const panelRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setCartOpen(false), [setCartOpen]);
  useOverlay(cartOpen, close, panelRef);
  if (!cartOpen) return null;
  return (
    <div
      ref={panelRef}
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <button
        aria-label="Close bag"
        className="animate-fade-soft absolute inset-0 bg-ink/40"
        onClick={close}
      />
      <aside className="animate-in slide-in-from-right absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-paper duration-300">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="text-base font-normal">Shopping Bag ({count})</h2>
          <button aria-label="Close bag" onClick={close}>
            <X className="h-5 w-5" strokeWidth={1.25} />
          </button>
        </div>
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="display text-2xl">Your bag is empty.</p>
            <Link to="/shop/$slug" params={{ slug: "outerwear" }} onClick={close} className="cta">
              Discover Outerwear <span aria-hidden>&gt;</span>
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {cart.map((l) => {
                const p = getProduct(l.productId);
                if (!p) return null;
                const k = lineKey(l);
                return (
                  <li key={k} className="flex gap-4 py-5">
                    <img
                      src={p.images[0]}
                      alt={p.imageAlt}
                      width={96}
                      height={120}
                      className="h-[120px] w-24 object-cover"
                    />
                    <div className="flex flex-1 flex-col text-sm">
                      <div className="flex justify-between gap-2">
                        <p>{p.name}</p>
                        <p>{formatCAD(p.price * l.qty)}</p>
                      </div>
                      <p className="mt-1 text-muted-foreground">
                        {l.colour} · Size {l.size}
                      </p>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center border border-input">
                          <button
                            aria-label="Decrease quantity"
                            className="p-2"
                            onClick={() => setQty(k, l.qty - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center" aria-live="polite">
                            {l.qty}
                          </span>
                          <button
                            aria-label="Increase quantity"
                            className="p-2"
                            onClick={() => setQty(k, l.qty + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          className="text-sm underline underline-offset-4"
                          onClick={() => remove(k)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-border px-6 py-6">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>{formatCAD(subtotal)} CAD</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Preview checkout. Shipping and taxes are not calculated, no payment is connected,
                and no order will be placed.
              </p>
              <Link to="/checkout" onClick={close} className="btn btn-solid mt-5 w-full">
                Review Bag
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
