import axios from "axios";
import { getAllRestaurants, getRestaurantById } from "../services/restaurantService";
import { getDishById, getDishesByRestaurantId } from "../services/dishService";

jest.mock("axios", () => ({ __esModule: true, default: { get: jest.fn() } }));
const get = axios.get as jest.Mock;

test.each([
  [() => getAllRestaurants(), "/restaurants"],
  [() => getRestaurantById(2), "/restaurants/2"],
  [() => getDishesByRestaurantId(1), "/dishes?restaurantId=1"],
  [() => getDishById(3), "/dishes/3"],
])("requests the right URL %#", async (call, path) => {
  get.mockResolvedValue({ data: "result" });
  await expect(call()).resolves.toBe("result");
  expect(get).toHaveBeenCalledWith(`http://localhost:3001${path}`);
});
