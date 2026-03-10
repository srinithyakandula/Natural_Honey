import "./Cart.css";

function Cart({ cartItems, setCartItems }) {

  const closeCart = () => {
    document.body.classList.remove("open-cart");
  };

  // increase quantity
  const increaseQty = (index) => {
    const updatedCart = [...cartItems];
    updatedCart[index].quantity += 1;
    setCartItems(updatedCart);
  };

  // decrease quantity
  const decreaseQty = (index) => {
    const updatedCart = [...cartItems];

    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      setCartItems(updatedCart);
    }
  };

  // remove item
  const removeItem = (index) => {
    const updatedCart = cartItems.filter((item, i) => i !== index);
    setCartItems(updatedCart);
  };

  // total price
  const totalPrice = cartItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  return (

    <div className="cart-overlay">

      <div className="cart-drawer">

        {/* HEADER */}
        <div className="cart-header">

          <h2>Your Cart</h2>

          <button className="close-btn" onClick={closeCart}>
            ✕
          </button>

        </div>


        {/* EMPTY CART */}
        {cartItems.length === 0 ? (

          <div className="empty-cart">

            <div className="empty-icon">🛒</div>

            <h3>Your cart is empty</h3>

            <p className="continue" onClick={closeCart}>
              Continue Shopping
            </p>

          </div>

        ) : (

          <>
          {/* CART ITEMS */}

          <div className="cart-items">

            {cartItems.map((item, index) => (

              <div className="cart-item" key={index}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-img"
                />

                <div className="cart-info">

                  <h4>{item.name}</h4>

                  <p className="cart-price">
                    ₹{item.price}
                  </p>

                  <div className="qty-box">

                    <button
                      className="qty-btn"
                      onClick={() => decreaseQty(index)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      className="qty-btn"
                      onClick={() => increaseQty(index)}
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(index)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>


          {/* TOTAL */}

          <div className="cart-total">

            <h3>Total ₹{totalPrice}</h3>

            <button className="checkout-btn">
              Proceed to Checkout
            </button>

          </div>

          </>

        )}

      </div>

    </div>

  );
}

export default Cart;