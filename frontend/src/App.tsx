import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { CartProvider } from "./context/CartContext";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import RestaurantMenu from "./pages/RestaurantMenu";
import DishDetails from "./pages/DishDetails";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";

export default function App() {
    return (
        <CartProvider>
            <BrowserRouter>
                <AppContent />
            </BrowserRouter>
        </CartProvider>
    );
}

function AppContent() {
    const location = useLocation();
    const showNavigation = location.pathname !== "/login";

    return (
        <>
            {showNavigation && <Navbar />}

            {/* TODO: protect /cart and /checkout once AuthContext exists */}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/restaurants" element={<Restaurants />} />
                <Route path="/restaurants/:id" element={<RestaurantMenu />} />
                <Route path="/dishes/:id" element={<DishDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="*" element={<NotFound />} />
            </Routes>

            {showNavigation && <Footer />}
        </>
    );
}
