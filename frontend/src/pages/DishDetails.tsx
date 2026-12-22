import { CSSProperties, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

interface Dish {
  id: number;
  restaurantId: number;
  restaurant: string;
  name: string;
  description: string;
  price: number;
  ingredients: string[];
  tags: string[];
  image?: string;
}

// Sample dishes. Replace with GET /api/dishes/:id once the backend is ready.
const dishes: Dish[] = [
  {
    id: 1,
    restaurantId: 1,
    restaurant: "Smash Club",
    name: "Double Smash",
    description: "Two thin beef patties with crisp edges, American cheese and house sauce on a soft potato bun.",
    price: 12.5,
    ingredients: ["Beef", "American cheese", "Pickles", "Onion", "House sauce", "Potato bun"],
    tags: ["Popular"],
  },
  {
    id: 2,
    restaurantId: 1,
    restaurant: "Smash Club",
    name: "Parmesan Fries",
    description: "Thin-cut fries, fried twice and tossed with parmesan, garlic and parsley.",
    price: 5.5,
    ingredients: ["Potato", "Parmesan", "Garlic", "Parsley"],
    tags: [],
  },
  {
    id: 3,
    restaurantId: 1,
    restaurant: "Smash Club",
    name: "Hot Honey Chicken",
    description: "Fried chicken thigh with hot honey, slaw and pickles on a soft potato bun.",
    price: 11.5,
    ingredients: ["Chicken", "Hot honey", "Cabbage slaw", "Pickles", "Potato bun"],
    tags: ["Spicy"],
  },
];

const MAX_QUANTITY = 20;
const money = (n: number) => `$${n.toFixed(2)}`;

const stepButton: CSSProperties = {
  width: 44,
  height: 44,
  border: "1px solid var(--line)",
  borderRadius: 8,
  background: "var(--bg)",
  color: "var(--text)",
  font: "inherit",
  cursor: "pointer",
};

export default function DishDetails() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const dish = dishes.find((d) => d.id === Number(id));

  if (!dish) {
    return (
      <main className="page">
        <h1>Dish not found</h1>
        <Link to="/restaurants">Browse restaurants</Link>
      </main>
    );
  }

  const changeQuantity = (next: number) => {
    setQuantity(next);
    setAdded(false);
  };

  const handleAdd = () => {
    addItem({
      id: dish.id,
      name: dish.name,
      price: dish.price,
      quantity,
      description: dish.description,
      image: dish.image,
    });
    setQuantity(1);
    setAdded(true);
  };

  return (
    <main className="page">
      <Link to={`/restaurants/${dish.restaurantId}`}>← Back to menu</Link>
      <p className="step">{dish.restaurant}</p>
      <h1>{dish.name}</h1>
      {dish.tags.length > 0 && <p className="muted">{dish.tags.join(", ")}</p>}

      <div className="layout">
        <section className="card">
          {dish.image && <img src={dish.image} alt={dish.name} style={{ width: "100%", borderRadius: 8 }} />}
          <h2>About this dish</h2>
          <p style={{ lineHeight: 1.5 }}>{dish.description}</p>
          <h3>Ingredients</h3>
          <p className="muted">{dish.ingredients.join(", ")}</p>
        </section>

        <aside className="card">
          <p className="row total" style={{ marginTop: 0 }}>
            <span>Price</span>
            <span>{money(dish.price)}</span>
          </p>
          <div className="row" style={{ alignItems: "center", marginBottom: 18 }}>
            <span>Quantity</span>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <button
                type="button"
                style={stepButton}
                aria-label="Decrease quantity"
                disabled={quantity === 1}
                onClick={() => changeQuantity(quantity - 1)}
              >
                −
              </button>
              <span aria-live="polite">{quantity}</span>
              <button
                type="button"
                style={stepButton}
                aria-label="Increase quantity"
                disabled={quantity === MAX_QUANTITY}
                onClick={() => changeQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
          </div>
          <button type="button" className="primary" onClick={handleAdd}>
            Add to cart, {money(dish.price * quantity)}
          </button>
          <p role="status">
            {added && (
              <>
                Added to your cart. <Link to="/cart">View cart</Link>
              </>
            )}
          </p>
        </aside>
      </div>
    </main>
  );
}