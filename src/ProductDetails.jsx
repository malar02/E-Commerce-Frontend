import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);

    useEffect(() => {

        fetch(`http://localhost:3000/products/${id}`)
            .then((response) => response.json())
            .then((data) => setProduct(data))
            .catch((err) => console.log(err));

    }, [id]);

    if (!product) {
        return <h2>Loading...</h2>;
    }

    return (

        <div className="details-container">

            <div className="left">
                <img src={product.image} alt={product.name} />
            </div>

            <div className="right">

                <h1>{product.name}</h1>

                <h2>${product.price}</h2>

                <p><b>Category:</b> {product.category}</p>

                <p>{product.description}</p>

            </div>

        </div>

    );

}

export default ProductDetails;