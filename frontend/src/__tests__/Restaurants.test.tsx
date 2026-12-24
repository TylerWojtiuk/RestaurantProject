import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Restaurants from "../pages/Restaurants";
import { getAllRestaurants } from "../services/restaurantService";
import { restaurants } from "../testData";

jest.mock("../services/restaurantService");
const getAll = getAllRestaurants as jest.Mock;

const setup = () => render(<MemoryRouter><Restaurants /></MemoryRouter>);

test("loads restaurants and links to their menus", async () => {
  getAll.mockResolvedValue(restaurants);
  setup();
  expect(await screen.findByRole("link", { name: /Smash Club/ })).toHaveAttribute("href", "/restaurants/1");
});

test("filters by search and rating", async () => {
  getAll.mockResolvedValue(restaurants);
  setup();
  await screen.findByText("Smash Club");
  fireEvent.click(screen.getByRole("button", { name: /4\.5\+/ }));
  expect(screen.queryByText("Ember & Dough")).not.toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Search restaurants or cuisines"), { target: { value: "zzz" } });
  expect(screen.getByText("No restaurants found")).toBeInTheDocument();
});

test("shows an error when loading fails", async () => {
  getAll.mockRejectedValue(new Error("down"));
  setup();
  expect(await screen.findByText("Failed to load restaurants.")).toBeInTheDocument();
});
