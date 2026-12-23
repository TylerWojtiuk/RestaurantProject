import { useState } from "react";
import RestaurantFilters from "../components/RestaurantFilter";
import RestaurantGrid from "../components/RestaurantGrid";
import useRestaurants from "../hooks/useRestaurants";
import type { RestaurantSort } from "../types/Restaurant";

import "../styles/Restaurants.css";

export default function Restaurants() {

  const { restaurants, loading, error } = useRestaurants();

  const [search, setSearch] = useState("");

  const [cuisine, setCuisine] = useState("All cuisines");

  const [highRating, setHighRating] = useState(false);

  const [sort, setSort] =
      useState<RestaurantSort>("recommended");

  const query = search.trim().toLowerCase();

  const filteredRestaurants = restaurants.filter(restaurant => {

    const matchesSearch = [
      restaurant.name,
      restaurant.cuisine,
      restaurant.category
    ].some(value =>
        value.toLowerCase().includes(query)
    );

    const matchesCuisine =
        cuisine === "All cuisines" ||
        restaurant.cuisine === cuisine ||
        restaurant.category === cuisine;

    const matchesRating =
        !highRating || restaurant.rating >= 4.5;

    return matchesSearch &&
        matchesCuisine &&
        matchesRating;
  });

  if (sort === "rating") {
    filteredRestaurants.sort(
        (a, b) => b.rating - a.rating
    );
  }

  if (sort === "fee") {
    filteredRestaurants.sort(
        (a, b) => a.deliveryFee - b.deliveryFee
    );
  }

  if (sort === "time") {
    filteredRestaurants.sort(
        (a, b) => a.deliveryMin - b.deliveryMin
    );
  }

  function resetFilters() {
    setSearch("");
    setCuisine("All cuisines");
    setHighRating(false);
    setSort("recommended");
  }

  if (loading) return <p>Loading restaurants...</p>;
  if (error) return <p>{error}</p>;

  return (
      <main className="restaurants-page">

        <div className="restaurants-container">

          <header className="restaurants-intro">
                    <span className="restaurants-eyebrow">
                        01 / EXPLORE
                    </span>

            <h1>Restaurants near you</h1>

            <p>
              Explore Brooklyn kitchens delivering
              to your door.
            </p>
          </header>

          <RestaurantFilters
              search={search}
              onSearchChange={setSearch}
              cuisine={cuisine}
              onCuisineChange={setCuisine}
              highRating={highRating}
              onRatingChange={setHighRating}
              sort={sort}
              onSortChange={setSort}
          />

          <div className="restaurant-results">
            <strong role="status">
              {filteredRestaurants.length}{" "}
              {filteredRestaurants.length === 1
                  ? "restaurant"
                  : "restaurants"}
            </strong>

            <span>Delivering to Brooklyn</span>
          </div>

          <RestaurantGrid
              restaurants={filteredRestaurants}
              onReset={resetFilters}
          />

        </div>
      </main>
  );
}
