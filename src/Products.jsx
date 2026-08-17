import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Products({ addToCart, addToWishlist }) {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {

      const response = await fetch(
        "https://e-commerce-backend-t8q6.onrender.com/getProducts"
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.status}`);
      }

      const data = await response.json();

      console.log("Products from backend:", data);

      setProducts(data);

    } catch (error) {

      console.error("Error fetching products:", error);

    }
  }

  return (
    <div className="product-container">

      {products.length === 0 ? (

        <h2>No Products Available</h2>

      ) : (

        products.map((product) => (

          <div
            className="product-card"
            key={product._id}
          >

            <img
              src={product.image}
              alt={product.name}
            />

            <h2>{product.name}</h2>

            <p>{product.category}</p>

            <h3 className="price">
              ${product.price}
            </h3>

            <div className="btn-group">

              <button
                type="button"
                onClick={() => addToCart(product)}
              >
                🛒 Add to Cart
              </button>

              <button
                type="button"
                onClick={() => addToWishlist(product)}
              >
                ❤️ Wishlist
              </button>

            </div>

            <Link
              to={`/products/${product._id}`}
              className="details-btn"
            >
              🔍 View Details
            </Link>

          </div>

        ))

      )}

    </div>
  );
}

export default Products;