function Cart({ cart, removeFromCart }) {

  return (

    <div className="product-container">

      <h1>🛒 Shopping Cart</h1>

      {cart.length === 0 ? (

        <h2>Your Cart is Empty</h2>

      ) : (

        cart.map((item) => (

          <div className="product-card" key={item.id}>

            <img
              src={item.image}
              alt={item.name}
            />

            <h2>{item.name}</h2>

            <p>{item.category}</p>

            <h3 className="price">
              ${item.price}
            </h3>

            <button
              onClick={() => removeFromCart(item.id)}
            >
              ❌ Remove
            </button>

          </div>

        ))

      )}

    </div>

  );

}

export default Cart;