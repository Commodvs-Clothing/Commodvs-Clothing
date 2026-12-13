import { useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct, type CollectionId } from "@/data/catalog";
import { StoreContext, type CartLine, type StoreValue } from "./store-context";
export type { CartLine } from "./store-context";

const CART_KEY = "commodvs-cart-v1";
const COLLECTION_KEY = "commodvs-collection";
const MAX_QTY = 10;

export function lineKey(l: Pick<CartLine, "productId" | "size" | "colour">) {
  return `${l.productId}|${l.size}|${l.colour}`;
}

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((sum, l) => sum + (getProduct(l.productId)?.price ?? 0) * l.qty, 0);
}

function validQty(qty: unknown): number | null {
  if (typeof qty !== "number" || !Number.isFinite(qty)) return null;
  const whole = Math.floor(qty);
  if (whole < 1) return null;
  return Math.min(whole, MAX_QTY);
}

/** Validate one cart line against the catalogue. Returns null if invalid. */
export function sanitizeLine(raw: unknown): CartLine | null {
  if (!raw || typeof raw !== "object") return null;
  const line = raw as Partial<CartLine>;
  if (typeof line.productId !== "string") return null;
  const product = getProduct(line.productId);
  if (!product) return null;
  if (typeof line.size !== "string" || !product.sizes.includes(line.size)) return null;
  if (typeof line.colour !== "string" || !product.colours.some((c) => c.name === line.colour)) {
    return null;
  }
  const qty = validQty(line.qty);
  if (qty === null) return null;
  return { productId: line.productId, size: line.size, colour: line.colour, qty };
}

/** Validate stored cart data, dropping bad lines and merging duplicates. */
export function sanitizeCart(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const merged = new Map<string, CartLine>();
  for (const entry of raw) {
    const line = sanitizeLine(entry);
    if (!line) continue;
    const key = lineKey(line);
    const existing = merged.get(key);
    if (existing) {
      existing.qty = Math.min(existing.qty + line.qty, MAX_QTY);
    } else {
      merged.set(key, { ...line });
    }
  }
  return [...merged.values()];
}

export function addLine(lines: CartLine[], line: CartLine): CartLine[] {
  const clean = sanitizeLine(line);
  if (!clean) return lines;
  const k = lineKey(clean);
  const found = lines.find((l) => lineKey(l) === k);
  if (found) {
    return lines.map((l) =>
      lineKey(l) === k ? { ...l, qty: Math.min(l.qty + clean.qty, MAX_QTY) } : l,
    );
  }
  return [...lines, clean];
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [collection, setCollectionState] = useState<CollectionId>("house");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    try {
      const c = sessionStorage.getItem(COLLECTION_KEY);
      if (c === "house" || c === "imperial") setCollectionState(c);
      const raw = localStorage.getItem(CART_KEY);
      if (raw) setCart(sanitizeCart(JSON.parse(raw)));
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* storage unavailable, cart still works in memory */
    }
  }, [cart, hydrated]);

  const setCollection = useCallback((c: CollectionId) => {
    setCollectionState(c);
    try {
      sessionStorage.setItem(COLLECTION_KEY, c);
    } catch {
      /* noop */
    }
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      collection,
      setCollection,
      cart,
      count: cart.reduce((n, l) => n + l.qty, 0),
      subtotal: cartSubtotal(cart),
      add: (line) => {
        setCart((c) => addLine(c, line));
        setCartOpen(true);
      },
      setQty: (key, qty) =>
        setCart((c) => {
          const clean = validQty(qty);
          if (clean === null) return c.filter((l) => lineKey(l) !== key);
          return c.map((l) => (lineKey(l) === key ? { ...l, qty: clean } : l));
        }),
      remove: (key) => setCart((c) => c.filter((l) => lineKey(l) !== key)),
      clear: () => setCart([]),
      cartOpen,
      setCartOpen,
      searchOpen,
      setSearchOpen,
    }),
    [collection, setCollection, cart, cartOpen, searchOpen],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const v = useContext(StoreContext);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}
