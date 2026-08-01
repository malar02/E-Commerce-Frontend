import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";

import Home from "./Home";
import Products from "./Products";
import Wishlist from "./Wishlist";
import Cart from "./Cart";
import ProductDetails from "./ProductDetails";

import "./index.css";

function App() {

  // Cart State
  const [cart, setCart] = useState([]);

  // Wishlist State
  const [wishlist, setWishlist] = useState([]);

  // Add to Cart
  const addToCart = (product) => {

    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      alert("Product already added to Cart");
      return;
    }

    setCart([...cart, product]);
  };

  // Add to Wishlist
  const addToWishlist = (product) => {

    const exists = wishlist.find((item) => item.id === product.id);

    if (exists) {
      alert("Product already added to Wishlist");
      return;
    }

    setWishlist([...wishlist, product]);
  };

  // Remove from Cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Remove from Wishlist
  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  return (

    <BrowserRouter>

      <nav className="navbar">

        <h2 className="logo">ShopEasy</h2>

        <div className="nav-links">

          <Link to="/">Home</Link>

          <Link to="/products">Products</Link>

          <Link to="/wishlist">
            ❤️ Wishlist ({wishlist.length})
          </Link>

          <Link to="/cart">
            🛒 Cart ({cart.length})
          </Link>

        </div>

      </nav>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/products"
          element={
            <Products
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />

        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
            />
          }
        />

        <Route
          path="/products/:id"
          element={<ProductDetails />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;