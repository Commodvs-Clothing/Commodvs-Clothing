import { useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct, type CollectionId } from "@/data/catalog";
import { StoreContext, type CartLine, type StoreValue } from "./store-context";
export type { CartLine } from "./store-context";

const CART_KEY = "commodvs-cart-v1";
const COLLECTION_KEY = "commodvs-collection";

export function lineKey(l: Pick<CartLine, "productId" | "size" | "colour">) {
  return `${l.productId}|${l.size}|${l.colour}`;
}

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((sum, l) => sum + (getProduct(l.productId)?.price ?? 0) * l.qty, 0);
}

export function addLine(lines: CartLine[], line: CartLine): CartLine[] {
  const k = lineKey(line);
  const found = lines.find((l) => lineKey(l) === k);
  if (found) return lines.map((l) => (lineKey(l) === k ? { ...l, qty: l.qty + line.qty } : l));
  return [...lines, line];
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
      if (raw) setCart((JSON.parse(raw) as CartLine[]).filter((l) => getProduct(l.productId)));
    } catch { /* ignore corrupt storage */ }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);

  const setCollection = useCallback((c: CollectionId) => {
    setCollectionState(c);
    try { sessionStorage.setItem(COLLECTION_KEY, c); } catch { /* noop */ }
  }, []);

  const value = useMemo<StoreValue>(() => ({
    collection, setCollection, cart,
    count: cart.reduce((n, l) => n + l.qty, 0),
    subtotal: cartSubtotal(cart),
    add: (line) => { setCart((c) => addLine(c, line)); setCartOpen(true); },
    setQty: (key, qty) => setCart((c) => qty <= 0 ? c.filter((l) => lineKey(l) !== key) : c.map((l) => lineKey(l) === key ? { ...l, qty } : l)),
    remove: (key) => setCart((c) => c.filter((l) => lineKey(l) !== key)),
    clear: () => setCart([]),
    cartOpen, setCartOpen, searchOpen, setSearchOpen,
  }), [collection, setCollection, cart, cartOpen, searchOpen]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const v = useContext(StoreContext);
  if (!v) throw new Error("useStore must be used inside StoreProvider");
  return v;
}
