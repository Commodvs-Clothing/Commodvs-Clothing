import { createContext } from "react";
import type { CollectionId } from "@/data/catalog";

export interface CartLine { productId: string; size: string; colour: string; qty: number }

export interface StoreValue {
  collection: CollectionId;
  setCollection: (c: CollectionId) => void;
  cart: CartLine[];
  count: number;
  subtotal: number;
  add: (line: CartLine) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  cartOpen: boolean;
  setCartOpen: (o: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (o: boolean) => void;
}

// Keep context identity separate from catalog-dependent provider updates.
export const StoreContext = createContext<StoreValue | null>(null);