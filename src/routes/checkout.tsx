import { createFileRoute, Link } from "@tanstack/react-router";
import { formatCAD, getProduct } from "@/data/catalog";
import { lineKey, useStore } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Preview Checkout | COMMODVS" },
      { name: "description", content: "Review your COMMODVS bag in the preview checkout." },
      { property: "og:title", content: "Preview Checkout | COMMODVS" },
      { property: "og:description", content: "Review your COMMODVS bag." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { cart, subtotal } = useStore();
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="eyebrow text-muted-foreground">Preview Checkout</p>
      <h1 className="display mt-4 text-5xl">Your Bag</h1>
      <p className="body-copy mt-6 border border-border bg-paper p-5 text-muted-foreground">
        This is a demonstration checkout. No payment provider is connected, shipping and taxes are
        not calculated, no order will be placed and no payment taken. Prices are illustrative in
        Canadian dollars.
      </p>
      {cart.length === 0 ? (
        <div className="mt-12">
          <p className="display text-2xl">Your bag is empty.</p>
          <Link to="/shop/$slug" params={{ slug: "outerwear" }} className="cta mt-6">
            Discover Outerwear <span aria-hidden>&gt;</span>
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-12 divide-y divide-border border-y border-border">
            {cart.map((l) => {
              const p = getProduct(l.productId);
              if (!p) return null;
              return (
                <li key={lineKey(l)} className="flex items-center gap-4 py-4 text-sm">
                  <img
                    src={p.images[0]}
                    alt={p.imageAlt}
                    width={64}
                    height={80}
                    className="h-20 w-16 object-cover"
                  />
                  <div className="flex-1">
                    <p>{p.name}</p>
                    <p className="text-muted-foreground">
                      {l.colour} · Size {l.size} · Qty {l.qty}
                    </p>
                  </div>
                  <p>{formatCAD(p.price * l.qty)} CAD</p>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatCAD(subtotal)} CAD</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Shipping and taxes are not calculated in this preview.
          </p>
          <button disabled className="btn btn-solid mt-8 w-full">
            Payment Not Yet Connected
          </button>
          <Link to="/shop/$slug" params={{ slug: "outerwear" }} className="cta mt-8">
            Continue Exploring <span aria-hidden>&gt;</span>
          </Link>
        </>
      )}
    </div>
  );
}
