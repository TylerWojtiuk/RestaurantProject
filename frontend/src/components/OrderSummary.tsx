import { ReactNode } from "react";
import { CartItem } from "../types/order";

const DELIVERY_FEE = 2.49;
const SERVICE_FEE = 1.6;
const money = (n: number) => `$${n.toFixed(2)}`;

export default function OrderSummary({ items, children, showItems = true }: { items: CartItem[]; children?: ReactNode; showItems?: boolean }) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const rows: [string, number][] = [
    ["Subtotal", subtotal],
    ["Delivery fee", DELIVERY_FEE],
    ["Service fee", SERVICE_FEE],
  ];
  return (
    <aside className="card summary">
      <h2>Order summary</h2>
      {showItems && items.map((i) => (
        <p className="row muted" key={i.id}>
          <span>{i.quantity} × {i.name}</span>
          <span>{money(i.price * i.quantity)}</span>
        </p>
      ))}
      {showItems && <hr />}
      {rows.map(([label, value]) => (
        <p className="row" key={label}><span>{label}</span><span>{money(value)}</span></p>
      ))}
      <hr />
      <p className="row total"><span>Total</span><span>{money(subtotal + DELIVERY_FEE + SERVICE_FEE)}</span></p>
      {children}
    </aside>
  );
}
