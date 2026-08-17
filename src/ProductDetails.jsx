import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {

        fetch(
            `https://e-commerce-backend-t8q6.onrender.com/products/${id}`
        )
            .then((response) => {

                if (!response.ok) {
                    throw new Error("Product not found");
                }

                return response.json();
            })
            .then((data) => {

                console.log("Product Details:", data);

                setProduct(data);
            })
            .catch((err) => {

                console.error("Error:", err);

                setError("Unable to load product details");
            });

    }, [id]);

    if (error) {
        return (
            <div className="details-container">
                <h2>{error}</h2>

                <Link to="/products">
                    ← Back to Products
                </Link>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="details-container">
                <h2>Loading...</h2>
            </div>
        );
    }

    return (

        <div className="details-container">

            <div className="left">

                <img
                    src={product.image}
                    alt={product.name}
                />

            </div>

            <div className="right">

                <h1>{product.name}</h1>

                <h2>${product.price}</h2>

                <p>
                    <b>Category:</b> {product.category}
                </p>

                <p>
                    {product.description}
                </p>

                <Link to="/products">
                    ← Back to Products
                </Link>

            </div>

        </div>
    );
}

export default ProductDetails;