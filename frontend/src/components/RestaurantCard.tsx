import type { Restaurant } from "../types/Restaurant";

interface RestaurantCardProps {
    restaurant: Restaurant;
}

export default function RestaurantCard({
                                           restaurant
                                       }: RestaurantCardProps) {

    return (
        <article className="restaurant-card">

            <img
                className="restaurant-image"
                src={restaurant.image}
                alt={restaurant.category}
                loading="lazy"
            />

            <div className="restaurant-card-body">

                <div className="restaurant-card-heading">
                    <h2>{restaurant.name}</h2>

                    <span>
                        ★ {restaurant.rating.toFixed(1)}
                    </span>
                </div>

                <p className="restaurant-category">
                    {restaurant.category} · {restaurant.cuisine}
                </p>

                <p className="restaurant-delivery">
                    {restaurant.deliveryMin}–
                    {restaurant.deliveryMax} min
                    <span>·</span>
                    ${restaurant.deliveryFee.toFixed(2)} delivery
                </p>

            </div>
        </article>
    );
}
