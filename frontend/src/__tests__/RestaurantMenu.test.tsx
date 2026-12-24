import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import RestaurantMenu from "../pages/RestaurantMenu";
import { getDishesByRestaurantId } from "../services/dishService";
import { getRestaurantById } from "../services/restaurantService";
import { dishes, restaurants } from "../testData";

jest.mock("../services/restaurantService");
jest.mock("../services/dishService");

beforeEach(() => {
  (getRestaurantById as jest.Mock).mockResolvedValue(restaurants[0]);
  (getDishesByRestaurantId as jest.Mock).mockResolvedValue(dishes);
});

const setup = () =>
  render(
    <MemoryRouter initialEntries={["/restaurants/1"]}>
      <Routes><Route path="/restaurants/:id" element={<RestaurantMenu />} /></Routes>
    </MemoryRouter>
  );

test("lists dishes with links to details", async () => {
  setup();
  expect(await screen.findByText("Double Smash")).toBeInTheDocument();
  expect(screen.getAllByRole("link", { name: "View Details" })[0]).toHaveAttribute("href", "/dishes/1");
});

test("filters vegetarian dishes and searches", async () => {
  setup();
  await screen.findByText("Double Smash");
  fireEvent.click(screen.getByRole("button", { name: "Vegetarian" }));
  expect(screen.queryByText("Double Smash")).not.toBeInTheDocument();
  expect(screen.getByText("Parmesan Fries")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Search dishes"), { target: { value: "zzz" } });
  expect(screen.getByText("No dishes match your filters.")).toBeInTheDocument();
});
