export const restaurants = [
  { id: 1, name: "Smash Club", cuisine: "American", category: "Burgers", rating: 4.8, deliveryMin: 25, deliveryMax: 35, deliveryFee: 2.49, image: "/a.jpg" },
  { id: 2, name: "Ember & Dough", cuisine: "Italian", category: "Pizza", rating: 4.3, deliveryMin: 30, deliveryMax: 40, deliveryFee: 1.99, image: "/b.jpg" },
];

export const dishes = [
  { id: 1, restaurantId: 1, name: "Double Smash", description: "Beef and cheese.", price: 12.5, category: "Mains", veg: false },
  { id: 2, restaurantId: 1, name: "Parmesan Fries", description: "Crispy fries.", price: 5.5, category: "Sides", veg: true },
];
