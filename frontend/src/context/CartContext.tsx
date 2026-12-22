import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { CartItem } from "../types/order";

// Sample items so Checkout works before the Cart feature is built.
const sample: CartItem[] = [
    { id: 1, name: "Double Smash", price: 12.5, quantity: 1, description: "Smashed beef, American cheese and pickles." },
    { id: 2, name: "Parmesan Fries", price: 5.5, quantity: 1, description: "Crinkle cut fries with parmesan and parsley." },
];

interface CartValue {
    items: CartItem[];
    addItem: (item: CartItem) => void;
    clearCart: () => void;
    updateQuantity: (id: number, quantity: number) => void;
    removeItem: (id: number) => void;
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
    // Adding a dish that's already in the cart raises its quantity
    const addItem = (item: CartItem) =>
        setItems((all) =>
            all.some((i) => i.id === item.id)
                ? all.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i))
                : [...all, item]
        );
    const updateQuantity = (id: number, quantity: number) =>
        setItems((all) => all.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i)));
    const removeItem = (id: number) => setItems((all) => all.filter((i) => i.id !== id));

    return (
        <CartContext.Provider value={{ items, addItem, clearCart: () => setItems([]), updateQuantity, removeItem }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const value = useContext(CartContext);
    if (!value) throw new Error("useCart must be used inside CartProvider");
    return value;
}
