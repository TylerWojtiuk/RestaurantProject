import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "../context/CartContext";
import Checkout from "../pages/Checkout";
import { placeOrder } from "../services/orderService";

jest.mock("../services/orderService", () => ({ placeOrder: jest.fn() }));

beforeEach(() => {
  localStorage.clear();
  (placeOrder as jest.Mock).mockResolvedValue({ id: 1234 });
});

const setup = () =>
  render(
    <MemoryRouter initialEntries={["/checkout"]}>
      <CartProvider>
        <Routes>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmed" element={<p>Confirmed page</p>} />
        </Routes>
      </CartProvider>
    </MemoryRouter>
  );

const submit = () => fireEvent.click(screen.getByRole("button", { name: "Place order" }));

test("shows errors for an empty form", async () => {
  setup();
  submit();
  expect(await screen.findByText("Enter your name")).toBeInTheDocument();
  expect(screen.getByText("Enter your ZIP code")).toBeInTheDocument();
  expect(placeOrder).not.toHaveBeenCalled();
});

test("places a valid order and goes to confirmation", async () => {
  setup();
  userEvent.type(screen.getByLabelText("Full name"), "Alex Rivera");
  userEvent.type(screen.getByLabelText("Phone number"), "917 555 0134");
  userEvent.type(screen.getByLabelText("Street address"), "184 Wyckoff Ave");
  userEvent.type(screen.getByLabelText("City"), "Brooklyn");
  userEvent.type(screen.getByLabelText("ZIP code"), "11237");
  submit();
  expect(await screen.findByText("Confirmed page")).toBeInTheDocument();
});
