import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { Restaurant } from "../types/Restaurant";
import { Dish } from "../types/Dish";

import { getRestaurantById } from "../services/restaurantService";
import { getDishesByRestaurantId } from "../services/dishService";

export default function RestaurantMenu() {

    const { id } = useParams();

    // Restaurant and dish states
    const [restaurant, setRestaurant] =
        useState<Restaurant | null>(null);

    const [dishes, setDishes] = useState<Dish[]>([]);

    // Loading and error states
    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // Filtering and sorting states
    const [selectedCategory, setSelectedCategory] =
        useState("All");

    const [vegetarianOnly, setVegetarianOnly] =
        useState(false);

    const [searchQuery, setSearchQuery] =
        useState("");

    const [sortBy, setSortBy] =
        useState("default");

    // Retrieve restaurant and dish data
    useEffect(() => {

        const loadMenu = async () => {

            setLoading(true);
            setError("");

            setSelectedCategory("All");
            setVegetarianOnly(false);
            setSearchQuery("");
            setSortBy("default");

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

                console.error("Failed to load restaurant menu:", err);

                setError("Failed to load restaurant menu.");

            } finally {

                setLoading(false);
            }
        };

        loadMenu();

    }, [id]);

    // Generate unique categories dynamically
    const categories = [
        "All",
        ...Array.from(
            new Set(dishes.map(dish => dish.category))
        )
    ];

    // Filter dishes by category, vegetarian status and search
    const filteredDishes = dishes.filter(dish => {

        const matchesCategory =
            selectedCategory === "All" ||
            dish.category === selectedCategory;

        const matchesVegetarian =
            !vegetarianOnly || dish.veg;

        const matchesSearch =
            dish.name.toLowerCase().includes(
                searchQuery.toLowerCase().trim()
            ) ||
            (dish.description || "").toLowerCase().includes(
                searchQuery.toLowerCase().trim()
            );

        return matchesCategory &&
            matchesVegetarian &&
            matchesSearch;
    });

    // Sort filtered dishes
    const sortedDishes = [...filteredDishes].sort((a, b) => {

        switch (sortBy) {

            case "price-low":
                return a.price - b.price;

            case "price-high":
                return b.price - a.price;

            case "name":
                return a.name.localeCompare(b.name);

            default:
                return 0;
        }
    });

    // Reset all filters
    const resetFilters = () => {

        setSelectedCategory("All");
        setVegetarianOnly(false);
        setSearchQuery("");
        setSortBy("default");

    };

    // Conditional rendering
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

            {/* Restaurant information */}

            <h1>{restaurant.name}</h1>

            <p>{restaurant.cuisine}</p>

            <p>{restaurant.description}</p>

            <p>Rating: {restaurant.rating}</p>

            <h2>Menu</h2>

            {/* Search bar */}

            <div className="menu-search">

                <input
                    type="text"
                    placeholder="Search dishes..."
                    value={searchQuery}
                    onChange={event =>
                        setSearchQuery(event.target.value)
                    }
                />

            </div>

            {/* Category buttons */}

            <div className="menu-categories">

                {categories.map(category => (

                    <button
                        key={category}
                        className={
                            selectedCategory === category
                                ? "category-button active"
                                : "category-button"
                        }
                        onClick={() =>
                            setSelectedCategory(category)
                        }
                    >
                        {category}
                    </button>

                ))}

            </div>

            {/* Vegetarian filter */}

            <label className="vegetarian-filter">

                <input
                    type="checkbox"
                    checked={vegetarianOnly}
                    onChange={event =>
                        setVegetarianOnly(event.target.checked)
                    }
                />

                Vegetarian Only

            </label>

            {/* Sorting dropdown */}

            <div className="menu-sort">

                <label htmlFor="sortBy">Sort by: </label>

                <select
                    id="sortBy"
                    value={sortBy}
                    onChange={event =>
                        setSortBy(event.target.value)
                    }
                >

                    <option value="default">
                        Default
                    </option>

                    <option value="price-low">
                        Price: Low to High
                    </option>

                    <option value="price-high">
                        Price: High to Low
                    </option>

                    <option value="name">
                        Name: A-Z
                    </option>

                </select>

            </div>

            {/* Reset filters button */}

            <button onClick={resetFilters}>
                Reset Filters
            </button>

            {/* Results counter */}

            <p>
                Showing {sortedDishes.length} of {dishes.length} dishes
            </p>

            {/* Empty menu message */}

            {dishes.length === 0 && (
                <p>No dishes available.</p>
            )}

            {/* No matching results message */}

            {dishes.length > 0 && sortedDishes.length === 0 && (
                <p>No dishes match your filters.</p>
            )}

            {/* Display filtered and sorted dishes */}

            {sortedDishes.map(dish => (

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