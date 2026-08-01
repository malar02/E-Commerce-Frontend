function Wishlist({ wishlist, removeFromWishlist }) {

  return (

    <div className="product-container">

      <h1>❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (

        <h2>Your Wishlist is Empty ❤️</h2>

      ) : (

        wishlist.map((item) => (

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
              onClick={() => removeFromWishlist(item.id)}
            >
              ❌ Remove
            </button>

          </div>

        ))

      )}

    </div>

  );

}

export default Wishlist;