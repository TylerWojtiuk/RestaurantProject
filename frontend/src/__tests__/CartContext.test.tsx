import { act, renderHook } from "@testing-library/react";
import { CartProvider, useCart } from "../context/CartContext";

beforeEach(() => localStorage.setItem("cart", "[]"));
const item = { id: 1, name: "Double Smash", price: 12.5, quantity: 1 };

test("adds, combines, updates and removes items", () => {
  const { result } = renderHook(() => useCart(), { wrapper: CartProvider });
  act(() => result.current.addItem(item));
  act(() => result.current.addItem(item));
  expect(result.current.items).toEqual([{ ...item, quantity: 2 }]);
  act(() => result.current.updateQuantity(1, 0));
  expect(result.current.items[0].quantity).toBe(1);
  act(() => result.current.removeItem(1));
  expect(result.current.items).toEqual([]);
});
