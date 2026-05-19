import React from "react";
import "./WhyChooseUs.css";

function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="why-container">

        {/* LEFT IMAGE */}
        <div className="why-img reveal parallax">
          <img src="/images/why_section/image.png" alt="Gardening" />
          <div className="why-badge">Trusted Across India 🌿</div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="why-content">
          <h2>Why Choose Us</h2>

          <p className="why-desc">
            At <strong>Nature and Science Garden Center</strong>, we believe
            every space can bloom into a green paradise. Our goal is to make
            gardening simple, enjoyable, and accessible for everyone.
          </p>

          <div className="why-points">

            <div className="why-item reveal">
              <span>🌿</span>
              <p>1000+ Curated Plant & Garden Products</p>
            </div>

            <div className="why-item reveal">
              <span>🪴</span>
              <p>Wide Range – Plants, Pots & Accessories</p>
            </div>

            <div className="why-item reveal">
              <span>🚚</span>
              <p>Fast & Reliable Delivery Across India</p>
            </div>

            <div className="why-item reveal">
              <span>🌱</span>
              <p>Expert Quality & Healthy Plants Guaranteed</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;