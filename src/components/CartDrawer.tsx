import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { useEffect } from "react";
import { formatCAD, getProduct } from "@/data/catalog";
import { lineKey, useStore } from "@/lib/store";

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, remove, subtotal, count } = useStore();
  useEffect(() => {
    if (!cartOpen) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [cartOpen, setCartOpen]);
  if (!cartOpen) return null;
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <button aria-label="Close bag" className="absolute inset-0 bg-ink/40 animate-fade-soft" onClick={() => setCartOpen(false)} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="eyebrow">Shopping Bag ({count})</h2>
          <button aria-label="Close bag" onClick={() => setCartOpen(false)}><X className="h-5 w-5" strokeWidth={1.25} /></button>
        </div>
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="font-serif text-2xl">Your bag is empty.</p>
            <Link to="/shop/$slug" params={{ slug: "new-arrivals" }} onClick={() => setCartOpen(false)} className="btn btn-outline">Explore New Arrivals</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {cart.map((l) => {
                const p = getProduct(l.productId)!;
                const k = lineKey(l);
                return (
                  <li key={k} className="flex gap-4 py-5">
                    <img src={p.images[0]} alt={p.name} width={96} height={120} className="h-[120px] w-24 object-cover" />
                    <div className="flex flex-1 flex-col text-[0.8rem]">
                      <div className="flex justify-between gap-2"><p>{p.name}</p><p>{formatCAD(p.price * l.qty)}</p></div>
                      <p className="mt-1 text-muted-foreground">{l.colour} · {l.size}</p>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center border border-input">
                          <button aria-label="Decrease quantity" className="p-2" onClick={() => setQty(k, l.qty - 1)}><Minus className="h-3 w-3" /></button>
                          <span className="w-6 text-center" aria-live="polite">{l.qty}</span>
                          <button aria-label="Increase quantity" className="p-2" onClick={() => setQty(k, l.qty + 1)}><Plus className="h-3 w-3" /></button>
                        </div>
                        <button className="text-[0.7rem] underline underline-offset-4" onClick={() => remove(k)}>Remove</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-border px-6 py-6">
              <div className="flex justify-between text-sm"><span>Subtotal</span><span>{formatCAD(subtotal)} CAD</span></div>
              <p className="mt-1 text-[0.7rem] text-muted-foreground">Shipping and taxes calculated at checkout.</p>
              <Link to="/checkout" onClick={() => setCartOpen(false)} className="btn btn-solid mt-5 w-full">Checkout</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
