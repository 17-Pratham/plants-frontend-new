import React from "react";

function CartItem({ item, removeFromCart, updateQty }) {
  return (
    <div className="cart-item">

      <img
        src={
          item.image?.startsWith("http")
            ? item.image
            : `http://https://plants-backend-zis5.onrender.com${item.image}`
        }
        alt={item.title}
      />

      <div className="cart-info">
        <h4>{item.title}</h4>
        <p className="variant">{item.variant}</p>

        <div className="cart-qty">
          <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
          <span>{item.qty}</span>
          <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
        </div>
      </div>

      <div className="cart-right">
        <button onClick={() => removeFromCart(item.id)}>🗑</button>

        <p className="price">₹{item.price * item.qty}</p>

        {item.old_price && (
          <span className="old">
            ₹{item.old_price * item.qty}
          </span>
        )}
      </div>
    </div>
  );
}

export default CartItem;