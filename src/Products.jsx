import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Products({ addToCart, addToWishlist }) {

  const [products, setProducts] = useState([]);

  function fetchProducts() {

    fetch("http://localhost:3000/getproducts")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.log(error);
      });

  }

  useEffect(() => {

    fetchProducts();

  }, []);

  return (

    <div className="product-container">

      {products.map((product) => (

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
              onClick={() => addToCart(product)}
            >
              🛒 Add to Cart
            </button>

            <button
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

      ))}

    </div>

  );

}

export default Products;