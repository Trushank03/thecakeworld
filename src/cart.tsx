import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Size = "Pastry" | "½ Kg" | "1 Kg";
export type CartItem = { key: string; name: string; size: Size; price: number; qty: number };

type CartCtx = {
  items: CartItem[];
  add: (name: string, size: Size, price: number) => void;
  inc: (key: string, d: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
};

const Ctx = createContext<CartCtx>(null as unknown as CartCtx);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);

  const value = useMemo<CartCtx>(
    () => ({
      items,
      open,
      setOpen,
      add: (name, size, price) =>
        setItems((cur) => {
          const key = `${name}|${size}`;
          const ex = cur.find((i) => i.key === key);
          if (ex) return cur.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
          return [...cur, { key, name, size, price, qty: 1 }];
        }),
      inc: (key, d) =>
        setItems((cur) =>
          cur.map((i) => (i.key === key ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0)
        ),
      remove: (key) => setItems((cur) => cur.filter((i) => i.key !== key)),
      clear: () => setItems([]),
      count: items.reduce((a, i) => a + i.qty, 0),
      total: items.reduce((a, i) => a + i.qty * i.price, 0),
    }),
    [items, open]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);
