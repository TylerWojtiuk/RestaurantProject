import { useEffect, useState } from "react";
import { getAllRestaurants } from "../services/restaurantService";
import type { Restaurant } from "../types/Restaurant";

export default function useRestaurants() {
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getAllRestaurants()
            .then(setRestaurants)
            .catch(() => setError("Failed to load restaurants."))
            .finally(() => setLoading(false));
    }, []);

    return { restaurants, loading, error };
}
