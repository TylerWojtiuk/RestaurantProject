export interface Restaurant {
    id: number;
    name: string;
    cuisine: string;
    category: string;
    rating: number;
    description?: string;
    deliveryMin: number;
    deliveryMax: number;
    deliveryFee: number;
    image: string;
}

export type RestaurantSort =
    | "recommended"
    | "rating"
    | "fee"
    | "time";