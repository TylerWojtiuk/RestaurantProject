import { CartItem, DeliveryDetails } from "../types/order";

// Simulated. Replace with POST /api/orders (with the JWT) once the backend is ready.
export async function placeOrder(details: DeliveryDetails, items: CartItem[]) {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { id: Date.now(), details, items };
}
