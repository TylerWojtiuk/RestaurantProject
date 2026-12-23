import { Link, Navigate, useLocation } from "react-router-dom";
import "./OrderConfirmed.css";

export default function OrderConfirmed() {
  const { state } = useLocation();
  const orderId: number | undefined = state?.orderId;

  // Someone typed the URL without placing an order.
  if (!orderId) return <Navigate to="/" replace />;

  return (
    <main className="page confirmed">
      <section className="card">
        <div className="check" aria-hidden="true">✓</div>
        <h1>Order placed!</h1>
        <p className="muted">
          Smash Club is getting your order ready. Estimated arrival: 25 to 35 minutes.
        </p>
        <p className="number">Order NB-{String(orderId).slice(-4)}</p>
        <Link className="home-link" to="/">Back to home →</Link>
      </section>
      <p className="caption muted">Nightbite / Order confirmed</p>
    </main>
  );
}