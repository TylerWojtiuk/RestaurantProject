import type { RestaurantSort } from '../types/Restaurant';
const cuisines = ['All cuisines', 'Burgers', 'Pizza', 'Japanese', 'Mexican', 'Vegetarian'];
interface RestaurantFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
    cuisine: string;
    onCuisineChange: (value: string) => void;
    highRating: boolean;
    onRatingChange: (value: boolean) => void;
    sort: RestaurantSort;
    onSortChange: (value: RestaurantSort) => void;
}
export default function RestaurantFilters({ search, onSearchChange, cuisine, onCuisineChange, highRating, onRatingChange, sort, onSortChange }: RestaurantFiltersProps) {
    return (
        <section className="restaurant-filters" aria-label="Filter restaurants">
            <div className="restaurant-search">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
                <input type="search" aria-label="Search restaurants or cuisines" placeholder="Search restaurants or cuisines" value={search} onChange={e => onSearchChange(e.target.value)} />
            </div>
            <div className="restaurant-filter-row">
                {cuisines.map(item => <button key={item} type="button" className="restaurant-pill" aria-pressed={cuisine === item} onClick={() => onCuisineChange(item)}>{item}</button>)}
                <button type="button" className="restaurant-pill" aria-pressed={highRating} onClick={() => onRatingChange(!highRating)}>★ 4.5+ rating</button>
                <select className="restaurant-pill" aria-label="Sort restaurants" value={sort} onChange={e => onSortChange(e.target.value as RestaurantSort)}>
                    <option value="recommended">Sort: Recommended</option><option value="rating">Sort: Highest rated</option><option value="fee">Sort: Lowest delivery fee</option><option value="time">Sort: Fastest delivery</option>
                </select>
            </div>
        </section>
    );
}
