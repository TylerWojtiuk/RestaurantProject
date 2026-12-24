import { render, screen } from "@testing-library/react";
import App from "./App";
import { getAllRestaurants } from "./services/restaurantService";

jest.mock("./services/restaurantService");

test("shows the home page", async () => {
  (getAllRestaurants as jest.Mock).mockResolvedValue([]);
  render(<App />);
  expect(await screen.findByRole("heading", { name: /Big cravings/ })).toBeInTheDocument();
});