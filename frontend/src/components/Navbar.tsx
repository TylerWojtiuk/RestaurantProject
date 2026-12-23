import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const count = useCart().items.reduce((sum, i) => sum + i.quantity, 0);
  const { user, logout } = useAuth();
  return (
    <header className="bar">
      <Link to="/" className="logo"><b>ϟ</b> nightbite</Link>
      <NavLink to="/restaurants">Restaurants</NavLink>
      <span className="muted">Brooklyn, NY</span>
      <nav>
        {user ? (
          <button type="button" onClick={logout}
            style={{ background: "none", border: 0, color: "inherit", font: "inherit", cursor: "pointer" }}>
            Log out
          </button>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
        <NavLink to="/cart">Cart <span className="badge">{count}</span></NavLink>
      </nav>
    </header>
  );
}
