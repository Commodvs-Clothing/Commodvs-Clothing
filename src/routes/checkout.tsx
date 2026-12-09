import { createFileRoute, Link } from "@tanstack/react-router";
import { formatCAD, getProduct } from "@/data/catalog";
import { lineKey, useStore } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout (Preview) — COMMODVS" },
      { name: "description", content: "Review your COMMODVS bag." },
      { property: "og:title", content: "Checkout — COMMODVS" },
      { property: "og:description", content: "Review your COMMODVS bag." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { cart, subtotal } = useStore();
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="eyebrow text-center text-muted-foreground">Preview Checkout</p>
      <h1 className="display mt-4 text-center text-5xl">Your Order</h1>
      <p className="mx-auto mt-6 max-w-md border border-border bg-paper p-4 text-center text-xs text-muted-foreground">
        This is a demonstration checkout. No payment provider is connected, so no order will be placed and no payment taken.
      </p>
      {cart.length === 0 ? (
        <div className="mt-12 text-center"><Link to="/" className="btn btn-outline">Continue Shopping</Link></div>
      ) : (
        <>
          <ul className="mt-12 divide-y divide-border border-y border-border">
            {cart.map((l) => {
              const p = getProduct(l.productId)!;
              return (
                <li key={lineKey(l)} className="flex items-center gap-4 py-4 text-sm">
                  <img src={p.images[0]} alt={p.name} width={64} height={80} className="h-20 w-16 object-cover" />
                  <div className="flex-1"><p>{p.name}</p><p className="text-xs text-muted-foreground">{l.colour} · {l.size} · Qty {l.qty}</p></div>
                  <p>{formatCAD(p.price * l.qty)}</p>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex justify-between text-sm"><span>Subtotal</span><span>{formatCAD(subtotal)} CAD</span></div>
          <button disabled className="btn btn-solid mt-8 w-full">Payment not yet connected</button>
        </>
      )}
    </div>
  );
}
