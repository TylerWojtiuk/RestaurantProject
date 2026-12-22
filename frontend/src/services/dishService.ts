import axios from "axios";
import { Dish } from "../types/Dish";

const API_URL = "http://localhost:3001";

export const getDishesByRestaurantId = async (
    restaurantId: number
): Promise<Dish[]> => {

    const response = await axios.get<Dish[]>(
        `${API_URL}/dishes?restaurantId=${restaurantId}`
    );

    return response.data;
};

export const getDishById = async (
    id: number
): Promise<Dish> => {

    const response = await axios.get<Dish>(
        `${API_URL}/dishes/${id}`
    );

    return response.data;
};