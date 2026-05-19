import "./CheckoutPage.css";
import { useCart } from "../context/CartContext";
import { useState } from "react";

function CheckoutPage() {
  const { cartItems } = useCart();

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  // 🔥 CALCULATIONS
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * (item.qty || 1),
    0,
  );

  const delivery = subtotal > 499 ? 0 : 50;

  const applyCoupon = () => {
    if (coupon === "SAVE10" && subtotal >= 1499) {
      setDiscount(subtotal * 0.1);
    } else {
      setDiscount(0);
      alert("Invalid or not applicable");
    }
  };

  const total = subtotal + delivery - discount;

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        {/* 🔥 LEFT SIDE */}
        <div className="checkout-left">
          {/* CONTACT */}
          <div className="checkout-card premium">
            <div className="card-header">
              <h3>Contact</h3>
              <span className="login-link">Sign in</span>
            </div>

            <div className="floating-group">
              <input type="email" required />
              <label>Email Address</label>
            </div>

            <div className="checkbox-row">
              <input type="checkbox" defaultChecked />
              <span>Email me with news & offers</span>
            </div>
          </div>

          {/* DELIVERY */}
          <div className="checkout-card premium">
            <h3>Delivery</h3>

            <div className="floating-group">
              <select>
                <option>India</option>
              </select>
              <label>Country / Region</label>
            </div>

            <div className="form-grid">
              <div className="floating-group">
                <input required />
                <label>First Name</label>
              </div>

              <div className="floating-group">
                <input required />
                <label>Last Name</label>
              </div>
            </div>

            <div className="floating-group">
              <input required />
              <label>Address</label>
            </div>

            <div className="form-grid-3">
              <div className="floating-group">
                <input required />
                <label>City</label>
              </div>

              <div className="floating-group">
                <select>
                  <option>Maharashtra</option>
                </select>
                <label>State</label>
              </div>

              <div className="floating-group">
                <input required />
                <label>PIN Code</label>
              </div>
            </div>

            <div className="floating-group">
              <input required />
              <label>Phone Number</label>
            </div>

            <div className="checkbox-row">
              <input type="checkbox" />
              <span>Save this information for next time</span>
            </div>
          </div>
        </div>

        {/* 🔥 RIGHT SIDE */}
        <div className="checkout-right">
          <div className="summary-card">
            <h3>Order Summary</h3>

            {/* PRODUCTS */}
            {cartItems.map((item) => (
              <div className="summary-item" key={item.id}>
                <img
                  src={
                    item.image.startsWith("http")
                      ? item.image
                      : `http://https://plants-backend-zis5.onrender.com${item.image}`
                  }
                  alt=""
                />
                <div>
                  <p>{item.title}</p>
                  <span>Qty: {item.qty || 1}</span>
                </div>
                <strong>₹{item.price * (item.qty || 1)}</strong>
              </div>
            ))}

            {/* 🔥 COUPON */}
            <div className="coupon-box">
              <input
                placeholder="Enter Coupon"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
              />
              <button onClick={applyCoupon}>Apply</button>
            </div>

            {discount > 0 && (
              <p className="discount-text">Coupon Applied: -₹{discount}</p>
            )}

            {/* 🔥 PRICE */}
            <div className="summary-total">
              <div>
                <span>Subtotal ({cartItems.length} items)</span>
                <span>₹{subtotal}</span>
              </div>

              <div>
                <span>Shipping</span>
                <span>{delivery === 0 ? "Free" : `₹${delivery}`}</span>
              </div>

              {discount > 0 && (
                <div>
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}

              <div className="total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button className="place-order-btn">Place Order</button>

            {/* 🔥 TRUST (COMPACT LIKE IMAGE) */}
            <div className="trust-section">
              <h4>10 Million+ Happy Customers Trust Us!</h4>

              <div className="trust-item">
                <span>🌱</span>
                <div>
                  <p>14-Day Replacement Guarantee</p>
                  <small>If plant arrives damaged, we replace it.</small>
                </div>
              </div>

              <div className="trust-item">
                <span>🌿</span>
                <div>
                  <p>Farm-Fresh, Long-Lasting Plants</p>
                  <small>Grown with love & care.</small>
                </div>
              </div>

              <div className="trust-item">
                <span>📦</span>
                <div>
                  <p>Safe, Secure Packaging</p>
                  <small>Delivered in perfect condition.</small>
                </div>
              </div>

              <div className="trust-item">
                <span>💚</span>
                <div>
                  <p>Trusted by 10M+ Plant Parents</p>
                  <small>India’s largest plant family.</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
