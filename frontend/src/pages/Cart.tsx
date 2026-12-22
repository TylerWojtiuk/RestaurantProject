import { Link } from "react-router-dom";
import OrderSummary from "../components/OrderSummary";
import { useCart } from "../context/CartContext";
import "./Cart.css";

export default function Cart() {
  const { items, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <main className="page">
        <h1>Your cart is empty</h1>
        <Link to="/restaurants">Browse restaurants</Link>
      </main>
    );
  }

  return (
    <main className="page">
      <Link to="/restaurants">← Keep browsing</Link>
      <p className="step">03 / Your order</p>
      <h1>Your cart</h1>
      <p className="muted">Review your order from Smash Club.</p>
      <div className="layout">
        <div>
          {items.map((item) => (
            <article className="card item" key={item.id}>
              {item.image ? <img src={item.image} alt="" /> : <div className="thumb" />}
              <div>
                <h3>{item.name}</h3>
                <p className="muted">{item.description}</p>
                <button aria-label={`Decrease ${item.name}`} disabled={item.quantity === 1}
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                <span className="qty">{item.quantity}</span>
                <button aria-label={`Increase ${item.name}`}
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <div className="side">
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                <button className="remove" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </article>
          ))}
          <div className="card">
            <strong>Delivery in 25 to 35 min</strong>
            <p className="muted">Delivering from Smash Club to Brooklyn, NY.</p>
          </div>
        </div>
        <OrderSummary items={items} showItems={false}>
          <Link className="primary checkout-link" to="/checkout">Go to checkout →</Link>
          <p className="muted"><small>You’ll confirm your delivery details at checkout.</small></p>
        </OrderSummary>
      </div>
    </main>
  );
}
