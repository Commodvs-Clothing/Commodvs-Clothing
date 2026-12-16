import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { RenPayLogo } from "@/components/RenPayLogo";
import { formatCAD, getProduct } from "@/data/catalog";
import { lineKey, useStore } from "@/lib/store";

type PaymentMethod = "card" | "renpay";

const PAYMENT_METHODS: {
  id: PaymentMethod;
  title: string;
  description: string;
}[] = [
  {
    id: "card",
    title: "Pay by card",
    description: "Debit or credit card.",
  },
  {
    id: "renpay",
    title: "Pay with RenPay",
    description: "Pay from your Renda balance, or scan the QR code in RenPay to approve.",
  },
];

/**
 * Accepted card brand badges, drawn locally as simple nominative marks.
 * No external assets; colours are the brands' recognisable acceptance colours.
 */
function CardBrandBadges() {
  // No background/border colour in the base: a second bg-* class would not
  // reliably override it (stylesheet order decides, not class order), which
  // left the white AMEX text on a white badge.
  const badge =
    "flex h-6 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[3px] border";
  const lightBadge = `${badge} border-border bg-white`;
  return (
    <span className="mt-3 flex flex-wrap gap-1.5">
      <span className="sr-only">Visa, Mastercard, American Express and Interac accepted.</span>
      <span aria-hidden className={lightBadge} title="Visa">
        <span className="text-[11px] font-bold italic tracking-wide text-[#1a1f71]">VISA</span>
      </span>
      <span aria-hidden className={lightBadge} title="Mastercard">
        <svg viewBox="0 0 32 20" className="h-4 w-7" role="presentation">
          <circle cx="12" cy="10" r="7" fill="#eb001b" />
          <circle cx="20" cy="10" r="7" fill="#f79e1b" fillOpacity="0.85" />
        </svg>
      </span>
      <span
        aria-hidden
        className={`${badge} border-[#2e77bc] bg-[#2e77bc]`}
        title="American Express"
      >
        <span className="text-[9px] font-bold tracking-wide text-white">AMEX</span>
      </span>
      <span aria-hidden className={`${lightBadge} flex-col`} title="Interac">
        <span className="text-[8px] font-bold leading-none tracking-wide text-black">INTERAC</span>
        <span className="mt-0.5 h-[3px] w-7 bg-[#ffcb05]" />
      </span>
    </span>
  );
}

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
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [previewNotice, setPreviewNotice] = useState<string | null>(null);
  const selectedMethod = PAYMENT_METHODS.find((m) => m.id === paymentMethod) ?? PAYMENT_METHODS[0]!;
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
          <fieldset className="mt-12">
            <legend className="eyebrow text-muted-foreground">Payment Method</legend>
            <div
              className="mt-4 grid gap-3 sm:grid-cols-2"
              role="radiogroup"
              aria-label="Payment method"
            >
              {PAYMENT_METHODS.map((method) => {
                const selected = paymentMethod === method.id;
                return (
                  <label
                    key={method.id}
                    className={`flex cursor-pointer items-start gap-3 border p-5 transition-colors ${
                      selected ? "border-ink bg-card" : "border-border bg-paper hover:border-ink/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      value={method.id}
                      checked={selected}
                      onChange={() => {
                        setPaymentMethod(method.id);
                        setPreviewNotice(null);
                      }}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden
                      className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4 ${
                        selected ? "border-ink" : "border-input"
                      }`}
                    >
                      {selected ? <span className="h-2 w-2 rounded-full bg-ink" /> : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-medium">{method.title}</span>
                        {method.id === "renpay" ? (
                          <RenPayLogo
                            variant="r"
                            label="RenPay logo, option A: orange artsy R"
                            className="h-6 w-auto shrink-0"
                          />
                        ) : null}
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        {method.description}
                      </span>
                      {method.id === "card" ? <CardBrandBadges /> : null}
                      {method.id === "renpay" ? (
                        <>
                          <span className="mt-2 block text-xs text-muted-foreground">
                            By Renda. No card details to enter.
                          </span>
                          <span className="mt-3 flex items-center gap-3 border-t border-dashed border-border pt-3">
                            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                              Option B
                            </span>
                            <RenPayLogo
                              variant="ren"
                              label="RenPay logo, option B: orange artsy Ren"
                              className="h-5 w-auto shrink-0"
                            />
                          </span>
                        </>
                      ) : null}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <div className="mt-10 border-t border-border pt-6">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatCAD(subtotal)} CAD</span>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-muted-foreground">Payment method</span>
              <span>{selectedMethod.title}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Shipping and taxes are not calculated in this preview.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-solid mt-8 w-full"
            onClick={() =>
              setPreviewNotice(
                `Preview only. You selected ${selectedMethod.title}. No order has been placed and no payment taken.`,
              )
            }
          >
            {selectedMethod.title} (Preview)
          </button>
          {previewNotice ? (
            <p
              role="status"
              className="body-copy mt-4 border border-border bg-card p-5 text-muted-foreground"
            >
              {previewNotice}
            </p>
          ) : null}
          <Link to="/shop/$slug" params={{ slug: "outerwear" }} className="cta mt-8">
            Continue Exploring <span aria-hidden>&gt;</span>
          </Link>
        </>
      )}
    </div>
  );
}
