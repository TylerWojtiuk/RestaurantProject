import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { CartProvider } from "../context/CartContext";
import Cart from "../pages/Cart";

beforeEach(() =>
  localStorage.setItem("cart", JSON.stringify([{ id: 1, name: "Double Smash", price: 12.5, quantity: 1 }])));

const setup = () => render(<MemoryRouter><CartProvider><Cart /></CartProvider></MemoryRouter>);

test("increasing quantity updates the total", () => {
  setup();
  fireEvent.click(screen.getByRole("button", { name: "Increase Double Smash" }));
  expect(screen.getByText("$29.09")).toBeInTheDocument();
});

test("removing the last item shows the empty cart", () => {
  setup();
  fireEvent.click(screen.getByRole("button", { name: "Remove" }));
  expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
});
