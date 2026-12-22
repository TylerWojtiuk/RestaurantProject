import type { Restaurant } from "../types/Restaurant";

import smashClub from "../assets/restaurants/smash-club.jpg";
import pizza from "../assets/restaurants/ember-dough.jpg";
import ramen from "../assets/restaurants/midnight-ramen.jpg";
import tacos from "../assets/restaurants/tacos-coyote.jpg";
import bowls from "../assets/restaurants/fieldwork-kitchen.jpg";
import chicken from "../assets/restaurants/bird-brine.jpg";


export const restaurants: Restaurant[] = [
  { id: 1, name: 'Smash Club', cuisine: 'American', category: 'Burgers', rating: 4.8, deliveryMin: 25, deliveryMax: 35, deliveryFee: 2.49, image: smashClub },
  { id: 2, name: 'Ember & Dough', cuisine: 'Italian', category: 'Pizza', rating: 4.7, deliveryMin: 30, deliveryMax: 40, deliveryFee: 1.99, image: pizza },
  { id: 3, name: 'Midnight Ramen', cuisine: 'Japanese', category: 'Ramen', rating: 4.9, deliveryMin: 25, deliveryMax: 40, deliveryFee: 2.99, image: ramen },
  { id: 4, name: 'Tacos Coyote', cuisine: 'Mexican', category: 'Tacos', rating: 4.8, deliveryMin: 20, deliveryMax: 30, deliveryFee: 1.99, image: tacos },
  { id: 5, name: 'Fieldwork Kitchen', cuisine: 'Vegetarian', category: 'Bowls', rating: 4.6, deliveryMin: 25, deliveryMax: 35, deliveryFee: 2.49, image: bowls },
  { id: 6, name: 'Bird & Brine', cuisine: 'American', category: 'Fried chicken', rating: 4.7, deliveryMin: 30, deliveryMax: 45, deliveryFee: 2.99, image: chicken },
];
