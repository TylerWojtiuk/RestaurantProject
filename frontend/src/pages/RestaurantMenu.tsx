import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { Restaurant } from "../types/Restaurant";
import { Dish } from "../types/Dish";

import { getRestaurantById } from "../services/restaurantService";
import { getDishesByRestaurantId } from "../services/dishService";

export default function RestaurantMenu() {

    const { id } = useParams();

    const [restaurant, setRestaurant] =
        useState<Restaurant | null>(null);

    const [dishes, setDishes] = useState<Dish[]>([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const loadMenu = async () => {

            setLoading(true);
            setError("");

            try {

                const restaurantId = Number(id);

                if (!id || !Number.isInteger(restaurantId) || restaurantId <= 0) {
                    setError("Invalid restaurant ID.");
                    return;
                }

                const restaurantData =
                    await getRestaurantById(restaurantId);

                const dishData =
                    await getDishesByRestaurantId(restaurantId);

                setRestaurant(restaurantData);
                setDishes(dishData);

            } catch (err) {

                setError("Failed to load restaurant menu.");

            } finally {

                setLoading(false);
            }
        };

        loadMenu();

    }, [id]);

    if (loading) {
        return <p>Loading restaurant menu...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!restaurant) {
        return <p>Restaurant not found.</p>;
    }

    return (
        <main>

            <Link to="/restaurants">
                Back to Restaurants
            </Link>

            <h1>{restaurant.name}</h1>

            <p>{restaurant.cuisine}</p>

            <p>{restaurant.description}</p>

            <p>Rating: {restaurant.rating}</p>

            <h2>Menu</h2>

            {dishes.length === 0 && (
                <p>No dishes available.</p>
            )}

            {dishes.map((dish) => (

                <div key={dish.id}>

                    <h3>{dish.name}</h3>

                    <p>{dish.description}</p>

                    <p>Category: {dish.category}</p>

                    <p>
                        {dish.veg
                            ? "Vegetarian"
                            : "Non-Vegetarian"}
                    </p>

                    <p>${dish.price.toFixed(2)}</p>

                    <Link to={`/dishes/${dish.id}`}>
                        View Details
                    </Link>

                    <hr />

                </div>

            ))}

        </main>
    );
}