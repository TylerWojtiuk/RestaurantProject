import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { Restaurant } from "../types/Restaurant";
import { Dish } from "../types/Dish";

import { getRestaurantById } from "../services/restaurantService";
import { getDishesByRestaurantId } from "../services/dishService";

import "./RestaurantMenu.css";
import MenuItemCard from "../components/MenuItemCard";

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
        <main className="restaurant-menu-page">

            {/* Back navigation */}

            <Link to="/restaurants">
                Back to Restaurants
            </Link>

            {/* Restaurant information */}

            {/* Restaurant banner */}

            <section className="restaurant-menu-banner">

                <img
                    className="restaurant-banner-image"
                    src={restaurant.image}
                    alt={restaurant.name}
                />

                <div className="restaurant-banner-overlay">

                    <div className="restaurant-banner-content">

                        <span className="restaurant-menu-label">
                            02 / MENU
                        </span>

                        <h1>{restaurant.name}</h1>

                        <p>{restaurant.cuisine}</p>

                        <p>{restaurant.description}</p>

                        <div className="restaurant-banner-info">

                            <span>
                                ★ {restaurant.rating.toFixed(1)}
                            </span>

                            <span>
                                {restaurant.deliveryMin}–{restaurant.deliveryMax} min
                            </span>

                            <span>
                                ${restaurant.deliveryFee.toFixed(2)} delivery
                            </span>

                        </div>

                    </div>

                </div>

            </section>

            <h2 className="menu-heading">Menu</h2>

            {/* Search bar */}

            <div className="menu-search">

                <svg
                    className="menu-search-icon"
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <circle cx="11" cy="11" r="7" />
                    <line x1="16" y1="16" x2="21" y2="21" />
                </svg>

                <input
                    type="text"
                    placeholder="Search dishes..."
                    aria-label="Search dishes"
                    value={searchQuery}
                    onChange={event =>
                        setSearchQuery(event.target.value)
                    }
                />

            </div>

            {/* Filters and sorting */}

            <div className="menu-controls">

                {/* Category buttons */}

                {categories.map(category => (

                    <button
                        key={category}
                        className={
                            selectedCategory === category
                                ? "menu-filter-button active"
                                : "menu-filter-button"
                        }
                        aria-pressed={selectedCategory === category}
                        onClick={() =>
                            setSelectedCategory(category)
                        }
                    >
                        {category === "All" ? "All dishes" : category}
                    </button>

                ))}

                {/* Vegetarian filter */}

                <button
                    className={
                        vegetarianOnly
                            ? "menu-filter-button active"
                            : "menu-filter-button"
                    }
                    aria-pressed={vegetarianOnly}
                    onClick={() =>
                        setVegetarianOnly(!vegetarianOnly)
                    }
                >
                    Vegetarian
                </button>

                {/* Sorting dropdown */}

                <select
                    className="menu-sort-select"
                    aria-label="Sort dishes"
                    value={sortBy}
                    onChange={event =>
                        setSortBy(event.target.value)
                    }
                >

                    <option value="default">
                        Sort: Recommended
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

            {/* Results counter and reset button */}

            <div className="menu-results">

                <p>
                    {sortedDishes.length}
                    {sortedDishes.length === 1 ? " dish" : " dishes"}
                </p>

                <button
                    className="menu-reset-button"
                    onClick={resetFilters}
                >
                    Reset Filters
                </button>

            </div>

            {/* Empty menu message */}

            {dishes.length === 0 && (
                <p>No dishes available.</p>
            )}

            {/* No matching results message */}

            {dishes.length > 0 && sortedDishes.length === 0 && (
                <p>No dishes match your filters.</p>
            )}

            {/* Display filtered and sorted dishes */}

 {/* Display filtered and sorted dishes */}

<div className="menu-items-grid">

    {sortedDishes.map(dish => (

        <MenuItemCard
            key={dish.id}
            dish={dish}
        />

    ))}

</div>

        </main>
    );
}