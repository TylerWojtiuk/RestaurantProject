export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface DeliveryDetails {
  name: string;
  phone: string;
  address: string;
  city: string;
  zip: string;
  notes?: string;
}
