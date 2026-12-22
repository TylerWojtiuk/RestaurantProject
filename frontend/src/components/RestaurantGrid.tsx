import type { Restaurant } from "../types/Restaurant";
import RestaurantCard from "./RestaurantCard";

interface RestaurantGridProps {
    restaurants: Restaurant[];
    onReset: () => void;
}

export default function RestaurantGrid({
                                           restaurants,
                                           onReset
                                       }: RestaurantGridProps) {

    if (restaurants.length === 0) {
        return (
            <div className="restaurant-empty">
                <h2>No restaurants found</h2>
                <p>Try a different search or filter.</p>

                <button
                    className="restaurant-pill"
                    onClick={onReset}
                >
                    Clear filters
                </button>
            </div>
        );
    }

    return (
        <div className="restaurant-grid">
            {restaurants.map(restaurant => (
                <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                />
            ))}
        </div>
    );
}
