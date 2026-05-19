import React from "react";
import { useCart } from "../../context/CartContext";
import "./CartDrawer.css";
import CartItem from "./CartItem";
import { useNavigate } from "react-router-dom";

function CartDrawer() {
  const {
    cartItems,
    removeFromCart,
    updateQty,
    totalPrice,
    isOpen,
    setIsOpen,
  } = useCart();

  const freeLimit = 500;
  const navigate = useNavigate();
  const savings = cartItems.reduce(
    (acc, item) =>
      acc + ((item.old_price || item.price) - item.price) * item.qty,
    0
  );

  return (
    <>
      {/* OVERLAY */}
      <div
        className={`cart-overlay ${isOpen ? "show" : ""}`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* DRAWER */}
      <div className={`cart-drawer ${isOpen ? "open" : ""}`}>

        {/* HEADER */}
        <div className="cart-header">
          <h2>
            CART <span>({cartItems.length})</span>
          </h2>
          <button onClick={() => setIsOpen(false)}>✕</button>
        </div>

        {/* FREE DELIVERY */}
        <div className="cart-free">
          {totalPrice >= freeLimit
            ? "🌿 Yay! you're getting Free Delivery"
            : `🚚 Add ₹${freeLimit - totalPrice} more for Free Delivery`}
        </div>

        {/* EMPTY */}
        {cartItems.length === 0 ? (
          <div className="cart-empty">Your cart is empty 🛒</div>
        ) : (
          <>
            {/* ITEMS */}
            <div className="cart-items">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  removeFromCart={removeFromCart}
                  updateQty={updateQty}
                />
              ))}
            </div>

            {/* OFFER */}
            <div className="cart-offer">
              🎁 Use code <strong>SAVE10</strong> at checkout | 10% OFF
            </div>

            {/* RETURN */}
            <div className="cart-return">
              14 days Guaranteed Replacement of Damaged Product
            </div>

            {/* TOTAL */}
            <div className="cart-total">
              <div>
                <p>To Pay: ₹{totalPrice}</p>
                {savings > 0 && <span>₹{savings} saved!</span>}
              </div>
            </div>

            {/* CHECKOUT */}
            {/* <button className="checkout-btn">
              CHECKOUT — ₹{totalPrice}
            </button> */}
            <button className="checkout-btn" onClick={() => navigate("/checkout")}>
             CHECKOUT — ₹{totalPrice}
          </button>
          </>
        )}
      </div>
    </>
  );
}

export default CartDrawer;