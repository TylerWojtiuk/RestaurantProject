import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "../context/CartContext";
import DishDetails from "../pages/DishDetails";
import { getDishById } from "../services/dishService";
import { getRestaurantById } from "../services/restaurantService";
import { dishes, restaurants } from "../testData";

jest.mock("../services/restaurantService");
jest.mock("../services/dishService");

beforeEach(() => {
  localStorage.setItem("cart", "[]");
  (getDishById as jest.Mock).mockResolvedValue(dishes[0]);
  (getRestaurantById as jest.Mock).mockResolvedValue(restaurants[0]);
});

test("adds the chosen quantity to the cart", async () => {
  render(
    <MemoryRouter initialEntries={["/dishes/1"]}>
      <CartProvider>
        <Routes><Route path="/dishes/:id" element={<DishDetails />} /></Routes>
      </CartProvider>
    </MemoryRouter>
  );
  fireEvent.click(await screen.findByRole("button", { name: "Increase quantity" }));
  fireEvent.click(screen.getByRole("button", { name: /Add to cart/ }));
  expect(screen.getByText(/Added to your cart/)).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem("cart")!)[0].quantity).toBe(2);
});
