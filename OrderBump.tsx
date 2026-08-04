"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";

export interface CartItem {
  sku: string;
  name: string;
  price: number;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  count: number;
  total: number;
  add: (item: Omit<CartItem, "qty">) => void;
  remove: (sku: string) => void;
  open: () => void;
  close: () => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((n, i) => n + i.qty, 0);
    const total = items.reduce((n, i) => n + i.qty * i.price, 0);
    return {
      items,
      isOpen,
      count,
      total,
      add: (item) => {
        setItems((prev) => {
          const found = prev.find((p) => p.sku === item.sku);
          if (found) {
            return prev.map((p) => (p.sku === item.sku ? { ...p, qty: p.qty + 1 } : p));
          }
          return [...prev, { ...item, qty: 1 }];
        });
        setIsOpen(true);
      },
      remove: (sku) => setItems((prev) => prev.filter((p) => p.sku !== sku)),
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      clear: () => setItems([]),
    };
  }, [items, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
