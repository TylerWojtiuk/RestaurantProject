import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
    const count = useCart().items.reduce((sum, i) => sum + i.quantity, 0);
    return (
        <header className="bar">
            <Link to="/" className="logo"><b>ϟ</b> nightbite</Link>
            <NavLink to="/restaurants">Restaurants</NavLink>
            <span className="muted">Brooklyn, NY</span>
            <nav>
                <NavLink to="/login">Account</NavLink>
                <NavLink to="/cart">Cart <span className="badge">{count}</span></NavLink>
            </nav>
        </header>
    );
}
