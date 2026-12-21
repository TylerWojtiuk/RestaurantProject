import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { CartItem } from "../types/order";

// Sample items so Checkout works before the Cart feature is built.
const sample: CartItem[] = [
  { id: 1, name: "Double Smash", price: 12.5, quantity: 1 },
  { id: 2, name: "Parmesan Fries", price: 5.5, quantity: 1 },
];

interface CartValue {
  items: CartItem[];
  clearCart: () => void;
}

const CartContext = createContext<CartValue | null>(null);

function load(): CartItem[] {
  try {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : sample;
  } catch {
    return sample;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(load);
  useEffect(() => localStorage.setItem("cart", JSON.stringify(items)), [items]);
  return (
    <CartContext.Provider value={{ items, clearCart: () => setItems([]) }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
