import { Link } from "react-router-dom";
import { Dish } from "../types/Dish";

import "./MenuItemCard.css";

interface MenuItemCardProps {
    dish: Dish;
}

export default function MenuItemCard({ dish }: MenuItemCardProps) {

    return (
        <article className="menu-item-card">

            {dish.image ? (
                <img
                    className="menu-item-image"
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                />
            ) : (
                <div className="menu-item-placeholder">
                    No image available
                </div>
            )}

            <div className="menu-item-body">

                <div className="menu-item-heading">

                    <h3>{dish.name}</h3>

                    <span className="menu-item-price">
                        ${dish.price.toFixed(2)}
                    </span>

                </div>

                <p className="menu-item-description">
                    {dish.description}
                </p>

                <div className="menu-item-tags">

                    <span className="menu-item-category">
                        {dish.category}
                    </span>

                    {dish.veg && (
                        <span className="menu-item-vegetarian">
                            Vegetarian
                        </span>
                    )}

                </div>

                <Link
                    className="menu-item-details"
                    to={`/dishes/${dish.id}`}
                >
                    View Details
                </Link>

            </div>

        </article>
    );
}