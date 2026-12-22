import axios from "axios";
import { Restaurant } from "../types/Restaurant";

const API_URL = "http://localhost:3001";

export const getAllRestaurants = async (): Promise<Restaurant[]> => {

    const response = await axios.get<Restaurant[]>(
        `${API_URL}/restaurants`
    );

    return response.data;
};

export const getRestaurantById = async (
    id: number
): Promise<Restaurant> => {

    const response = await axios.get<Restaurant>(
        `${API_URL}/restaurants/${id}`
    );

    return response.data;
};