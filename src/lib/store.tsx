"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Product } from "@/types";
import { getProduct } from "@/data";

export interface CartItem {
  slug: string;
  qty: number;
  color: string;
}

interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  hydrated: boolean;
  addToCart: (slug: string, color: string, qty?: number) => void;
  removeFromCart: (slug: string, color: string) => void;
  setQty: (slug: string, color: string, qty: number) => void;
  toggleWishlist: (slug: string) => void;
  inWishlist: (slug: string) => boolean;
  cartCount: number;
  cartTotal: number;
  cartProducts: { item: CartItem; product: Product }[];
}

const StoreContext = createContext<StoreState | null>(null);

const KEY = "aurelle-store-v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (Array.isArray(data.cart)) setCart(data.cart);
        if (Array.isArray(data.wishlist)) setWishlist(data.wishlist);
      }
    } catch {
      // corrupted storage — start fresh
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(KEY, JSON.stringify({ cart, wishlist }));
  }, [cart, wishlist, hydrated]);

  const addToCart = useCallback((slug: string, color: string, qty = 1) => {
    setCart((prev) => {
      const found = prev.find((i) => i.slug === slug && i.color === color);
      if (found)
        return prev.map((i) =>
          i.slug === slug && i.color === color ? { ...i, qty: i.qty + qty } : i
        );
      return [...prev, { slug, color, qty }];
    });
  }, []);

  const removeFromCart = useCallback((slug: string, color: string) => {
    setCart((prev) => prev.filter((i) => !(i.slug === slug && i.color === color)));
  }, []);

  const setQty = useCallback((slug: string, color: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => !(i.slug === slug && i.color === color))
        : prev.map((i) =>
            i.slug === slug && i.color === color ? { ...i, qty } : i
          )
    );
  }, []);

  const toggleWishlist = useCallback((slug: string) => {
    setWishlist((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const inWishlist = useCallback(
    (slug: string) => wishlist.includes(slug),
    [wishlist]
  );

  const cartProducts = useMemo(
    () =>
      cart
        .map((item) => ({ item, product: getProduct(item.slug) }))
        .filter((x): x is { item: CartItem; product: Product } => !!x.product),
    [cart]
  );

  const cartCount = useMemo(() => cart.reduce((n, i) => n + i.qty, 0), [cart]);
  const cartTotal = useMemo(
    () => cartProducts.reduce((n, { item, product }) => n + item.qty * product.price, 0),
    [cartProducts]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      hydrated,
      addToCart,
      removeFromCart,
      setQty,
      toggleWishlist,
      inWishlist,
      cartCount,
      cartTotal,
      cartProducts,
    }),
    [cart, wishlist, hydrated, addToCart, removeFromCart, setQty, toggleWishlist, inWishlist, cartCount, cartTotal, cartProducts]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
