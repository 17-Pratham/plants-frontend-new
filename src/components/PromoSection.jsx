import React from "react";
import "./PromoSection.css";

function PromoSection() {
  return (
    <section className="promo-section">
      <div className="promo-container">

        {/* 1 */}
        <div className="promo-card reveal card-hover">
          <div className="promo-img-box">
            <img src="/images/promo/combo.png" alt="Combos" />
            <div className="promo-title">Combos</div>
          </div>
          <p className="promo-text">Get 4 at ₹699</p>
        </div>

        {/* 2 */}
        <div className="promo-card reveal card-hover">
          <div className="promo-img-box">
            <img src="/images/promo/spray_bottle.png" alt="Plant Care" />
            <div className="promo-title">Plant Care</div>
          </div>
          <p className="promo-text">Upto 65% Off</p>
        </div>

        {/* 3 */}
        <div className="promo-card reveal card-hover">
          <div className="promo-img-box">
            <img src="/images/promo/ceramic.png" alt="Ceramics" />
            <div className="promo-title">Ceramics</div>
          </div>
          <p className="promo-text">Upto 40% Off</p>
        </div>

        {/* 4 */}
        <div className="promo-card reveal card-hover">
          <div className="promo-img-box">
            <img src="/images/promo/seed.png" alt="Seeds" />
            <div className="promo-title">Seeds</div>
          </div>
          <p className="promo-text">Starting at ₹99</p>
        </div>

      </div>
    </section>
  );
}

export default PromoSection;