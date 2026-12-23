import { CSSProperties, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getDishById } from "../services/dishService";
import { getRestaurantById } from "../services/restaurantService";
import type { Dish } from "../types/Dish";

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
  const [dish, setDish] = useState<Dish | null>(null);
  const [restaurantName, setRestaurantName] = useState("");
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const found = await getDishById(Number(id));
        setDish(found);
        const restaurant = await getRestaurantById(found.restaurantId);
        setRestaurantName(restaurant.name);
      } catch {
        setDish(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <main className="page"><p>Loading dish...</p></main>;

  if (!dish) {
    return (
      <main className="page">
        <h1>Dish not available</h1>
        <p className="muted">It may not exist, or the server isn’t running.</p>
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
      <p className="step">{restaurantName}</p>
      <h1>{dish.name}</h1>

      <div className="layout">
        <section className="card">
          {dish.image && <img src={dish.image} alt={dish.name} style={{ width: "100%", borderRadius: 8 }} />}
          <h2>About this dish</h2>
          <p style={{ lineHeight: 1.5 }}>{dish.description}</p>
          {dish.ingredients && (
            <>
              <h3>Ingredients</h3>
              <p className="muted">{dish.ingredients.join(", ")}</p>
            </>
          )}
        </section>

        <aside className="card">
          <p className="row total" style={{ marginTop: 0 }}>
            <span>Price</span>
            <span>{money(dish.price)}</span>
          </p>
          <div className="row" style={{ alignItems: "center", marginBottom: 18 }}>
            <span>Quantity</span>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <button type="button" style={stepButton} aria-label="Decrease quantity"
                disabled={quantity === 1} onClick={() => changeQuantity(quantity - 1)}>−</button>
              <span aria-live="polite">{quantity}</span>
              <button type="button" style={stepButton} aria-label="Increase quantity"
                disabled={quantity === MAX_QUANTITY} onClick={() => changeQuantity(quantity + 1)}>+</button>
            </div>
          </div>
          <button type="button" className="primary" onClick={handleAdd}>
            Add to cart, {money(dish.price * quantity)}
          </button>
          <p role="status">
            {added && <>Added to your cart. <Link to="/cart">View cart</Link></>}
          </p>
        </aside>
      </div>
    </main>
  );
}
