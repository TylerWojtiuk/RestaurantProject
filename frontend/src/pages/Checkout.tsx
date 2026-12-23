import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import FormInput from "../components/FormInput";
import OrderSummary from "../components/OrderSummary";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../services/orderService";
import { DeliveryDetails } from "../types/order";

export default function Checkout() {
  const { items, clearCart } = useCart();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<DeliveryDetails>();
  const [failed, setFailed] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (details: DeliveryDetails) => {
    setFailed(false);
    try {
      const order = await placeOrder(details, items);
      navigate("/order-confirmed", { replace: true, state: { orderId: order.id } });
      clearCart();
    } catch {
      setFailed(true);
    }
  };

  if (items.length === 0) {
  return (
    <main className="page">
      <h1>Your cart is empty</h1>
      <Link to="/restaurants">Browse restaurants</Link>
    </main>
  );
}

  const required = (message: string) => ({ required: message });

  return (
    <main className="page">
      <Link to="/cart">← Back to cart</Link>
      <p className="step">04 / Delivery</p>
      <h1>Checkout</h1>
      <p className="muted">Choose where to send your order.</p>
      <div className="layout">
        <div>
        <form id="checkout" className="card fields" onSubmit={handleSubmit(onSubmit)} noValidate>
          <h2 className="wide">Delivery address</h2>
          <FormInput label="Full name" placeholder="Alex Rivera" autoComplete="name" error={errors.name?.message}
            {...register("name", required("Enter your name"))} />
          <FormInput label="Phone number" placeholder="(917) 555-0134" type="tel" autoComplete="tel" error={errors.phone?.message}
            {...register("phone", { ...required("Enter your phone number"),
              pattern: { value: /^[\d\s()+.-]{10,}$/, message: "Enter at least 10 digits" } })} />
          <FormInput className="wide" label="Street address" placeholder="184 Wyckoff Ave" autoComplete="street-address" error={errors.address?.message}
            {...register("address", required("Enter your street address"))} />
          <FormInput label="City" placeholder="Brooklyn" autoComplete="address-level2" error={errors.city?.message}
            {...register("city", required("Enter your city"))} />
          <FormInput label="ZIP code" placeholder="11237" autoComplete="postal-code" error={errors.zip?.message}
            {...register("zip", { ...required("Enter your ZIP code"),
              pattern: { value: /^\d{5}$/, message: "Enter a 5 digit ZIP code" } })} />
          <FormInput className="wide" label="Delivery notes (optional)" placeholder="Buzz apartment 2B" {...register("notes")} />
        </form>
        <section className="card payment">
          <h2>Payment</h2>
          <p className="muted">Pay on delivery. Card or cash.</p>
        </section>
        </div>
        <OrderSummary items={items}>
          <button form="checkout" className="primary" disabled={isSubmitting}>
            {isSubmitting ? "Placing order..." : "Place order"}
          </button>
          {failed && <p role="alert" className="error">Your order didn’t go through. Try again.</p>}
        </OrderSummary>
      </div>
    </main>
  );
}

