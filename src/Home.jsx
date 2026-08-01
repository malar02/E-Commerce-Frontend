import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home({ title, description }) {

  const navigate = useNavigate();

  return (
    <div className="home">

      <div className="home-left">

        <h1>{title}</h1>

        <p>{description}</p>

        <button
          className="shop-btn"
          onClick={() => navigate("/products")}
        >
          🌊 Explore Ocean Shop
        </button>

      </div>

    </div>
  );
}

export default Home;