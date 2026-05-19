import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* TOP STRIP */}
      <div className="footer-top">
        <p>
          🌿 Plants Grow People 🌿 Plants Grow People 🌿 Plants Grow People
        </p>
      </div>

      {/* MAIN FOOTER */}
      <div className="footer-container">

        {/* ABOUT */}
        <div className="footer-col">
          <div>ABOUT US</div>
          <ul>
            <li><a href="#">Our Story</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Locate Stores</a></li>
          </ul>
        </div>

        {/* CUSTOMER */}
        <div className="footer-col">
          <div>CUSTOMER CARE</div>
          <ul>
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Track Order</a></li>
            <li><a href="#">FAQs</a></li>
          </ul>
        </div>

        {/* OFFERS */}
        <div className="footer-col">
          <div>OFFERS & REWARDS</div>
          <ul>
            <li><a href="#">Rewards Club</a></li>
            <li><a href="#">Coupons</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <div>GET IN TOUCH</div>
          <p>📱 WhatsApp: 7090970909</p>
          <p>📞 +91 9129912991</p>
          <p>✉ support@plants.com</p>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-col newsletter">
          <div>SIGN UP FOR NEWSLETTER</div>

          <div className="newsletter-box">
            <input type="email" placeholder="Enter email address" />
            <button>→</button>
          </div>

          <p className="small-text">
            Get plant care tips, offers & updates.
          </p>

          {/* SOCIAL */}
          <div className="social-icons">
            <a href="#">f</a>
            <a href="#">x</a>
            <a href="#">ig</a>
            <a href="#">in</a>
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 Nature & Science Garden Center. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;