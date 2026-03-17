import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { useCart } from "./context/CartContext";  
import Navbar from "./components/Navbar";
import Cart from "../src/components/Product/Cart";             
import Home from "./pages/Home";
import Product from "./pages/Product";
import Login from "./pages/Login";
import OrderHistory from "./pages/OrderHistory";
import Footer from "./components/Footer";
import Favorite from "./pages/Favorite";

function AppContent() {
  const location = useLocation();
  const { totalItems, setCartOpen } = useCart(); 

  return (
    <>
      {location.pathname !== "/login" && (
        <Navbar
          transparent={true}
          cartCount={totalItems}
          onCartClick={() => setCartOpen(true)} 
        />
      )}

      <Cart /> 

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/history-orders" element={<OrderHistory />} />
        <Route path="/favorites" element={<Favorite />} />
        <Route path="/products" element={<Product />} /> 
      </Routes>

      {location.pathname !== "/login" && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider> 
        <AppContent />
      </CartProvider>
    </BrowserRouter>
  );
}