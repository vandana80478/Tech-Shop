import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, increment, decrement } from "../Cart Page/cartSlice";
import "./Cart.css";
import { FaTrash } from "react-icons/fa";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  // Price calculations
  const originalPrice = cartItems.reduce(
    (total, item) => total + item.originalPrice * item.quantity,
    0
  );

  const finalPrice = cartItems.reduce(
    (total, item) => total + item.finalPrice * item.quantity,
    0
  );

  const discount = originalPrice - finalPrice;

  return (
    <div className="cart-page">
      {/* ================= LEFT SIDE ================= */}
      <div className="cart-left">
        {cartItems.length === 0 ? (
          <h2 className="empty-cart">Your cart is empty 🛒</h2>
        ) : (
          cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.images[0]} alt={item.title} />

              <div className="cart-info">
                <h4>{item.title}</h4>

                <div className="cart-price">
                  <span className="final">₹{item.finalPrice}</span>
                  <span className="original">₹{item.originalPrice}</span>
                </div>

                {/* ===== Quantity Controls ===== */}
                <div className="quantity-box">
                  <button onClick={() => dispatch(decrement(item.id))}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => dispatch(increment(item.id))}
                    disabled={item.quantity === 5}
                    className={item.quantity === 5 ? "disabled-btn" : ""}
                  >
                    +
                  </button>
                </div>

                {/* ===== Disable Icon at Max Limit ===== */}
                {item.quantity === 5 && (
                  <img
                    src="https://cdn1.iconfinder.com/data/icons/cursor-pointers/24/10-1024.png"
                    alt="Limit reached"
                    className="disable-icon"
                  />
                )}
              </div>

              <div className="delete-wrapper">
                <FaTrash
                  className="delete-icon"
                  onClick={() => dispatch(removeFromCart(item.id))}
               />
               <span className="delete-tooltip">Remove item</span>
              </div>

            </div>
          ))
        )}
      </div>

      {/* ================= RIGHT SIDE ================= */}
      <div className="cart-right">
        <h3>Order Summary ({cartItems.length} items)</h3>

        <div className="summary-row">
          <span>Original Price</span>
          <span>₹{originalPrice}</span>
        </div>

        <div className="summary-row discount">
          <span>Discount</span>
          <span>-₹{discount}</span>
        </div>

        <div className="summary-row">
          <span>Delivery</span>
          <span className="free">Free</span>
        </div>

        <hr />

        <div className="total-row">
          <span>Total Price</span>
          <span>₹{finalPrice}</span>
        </div>

        <button className="checkout-btn">Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
