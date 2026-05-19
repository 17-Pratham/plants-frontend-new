import "./GardenServices.css";
import { Link } from "react-router-dom";

function GardenServices() {
  return (
    <div className="gs-page">
      {/* 🔥 BREADCRUMB */}
      <div className="gs-breadcrumb">
        <Link to="/">Home</Link>
        <span> / </span>
        <span>Garden Services</span>
      </div>

      {/* 🔥 HERO (PREMIUM - SHORT) */}
      <section className="gs-hero">
        <div className="gs-overlay">
          <div className="gs-hero-content">
            <h1>
              Design Your Dream Garden <span>🌿</span>
            </h1>

            <p>
              Balcony • Terrace • Indoor • Office — Customized Garden Solutions
            </p>

            <div className="gs-hero-btns">
              <button className="gs-btn-primary">Book Free Consultation</button>
              <button className="gs-btn-outline">View Our Work</button>
            </div>
          </div>
        </div>
      </section>

      {/* 🔥 TRUST BAR */}
      <section className="gs-trust">
        <div>⭐ 500+ Happy Customers</div>
        <div>🌿 1000+ Plants Delivered</div>
        <div>🚚 Fast Setup</div>
        <div>💯 Premium Quality</div>
      </section>

      {/* 🔥 SERVICES (UGAOO STYLE) */}
      <section className="gs-services-clean">
        <div className="gs-section-header">
          <h2>Professional Garden Services For Every Space </h2>
        </div>
        <div className="gs-services-grid">
          {/* CARD 1 */}
          <div className="gs-service-card">
            <img src="/images/garden/card1.png" alt="" />
            <h3>Potted Exotic Garden Care</h3>
            <p>Add a touch of lush sophistication to your spaces.</p>
            <ul>
              <li>✔ Annual Maintenance Packages</li>
              <li>✔ Flexible Care Plans</li>
            </ul>
          </div>

          {/* CARD 2 */}
          <div className="gs-service-card">
            <img src="/images/garden/card2.png" alt="" />
            <h3>Vertical Gardens</h3>
            <p>Turn plain walls into stunning green features.</p>
            <ul>
              <li>✔ Bio-Wall Installation</li>
              <li>✔ Subscription Care Plans</li>
            </ul>
          </div>

          {/* CARD 3 */}
          <div className="gs-service-card">
            <img src="/images/garden/card3.png" alt="" />
            <h3>Corporate Plant Rentals</h3>
            <p>Elevate your workspace with curated greenery.</p>
            <ul>
              <li>✔ Premium Plants & Pots</li>
              <li>✔ Customized Setup</li>
            </ul>
          </div>

          {/* CARD 4 */}
          <div className="gs-service-card">
            <img src="/images/garden/card4.png" alt="" />
            <h3>Indoor Plant Styling</h3>
            <p>Bring nature indoors with elegant styling.</p>
            <ul>
              <li>✔ Personalized Recommendations</li>
              <li>✔ Interior Styling</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 🔥 PROCESS */}
      {/* ================= OUR PROCESS ================= */}
      <section className="proc-section">
        {/* HEADER */}
        <div className="proc-header">
          <h2>Our Process</h2>
        </div>

        {/* GRID */}
        <div className="proc-grid">
          {/* STEP 1 */}
          <div className="proc-card">
            <div className="proc-number">1</div>
            <h3>Site Visit & Evaluation</h3>
            <p>
              We assess lighting, drainage, water pressure, aesthetics, and more
              to understand your space.
            </p>
          </div>

          {/* STEP 2 */}
          <div className="proc-card">
            <div className="proc-number">2</div>
            <h3>Design & Planning</h3>
            <p>
              Our experts create a customized plan aligned with your interiors
              or project scope.
            </p>
          </div>

          {/* STEP 3 */}
          <div className="proc-card">
            <div className="proc-number">3</div>
            <h3>Client Approval</h3>
            <p>
              You review and approve the plan—we only move forward once you're
              happy.
            </p>
          </div>

          {/* STEP 4 */}
          <div className="proc-card">
            <div className="proc-number">4</div>
            <h3>Installation & Ongoing Care</h3>
            <p>
              We bring your garden to life and keep it thriving with our
              maintenance packages.
            </p>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="gs-why2">
        {/* HEADER */}
        <div className="gs-why2-header">
          <h2>WHY CHOOSE US</h2>
        </div>

        {/* ITEMS */}
        <div className="gs-why2-grid">
          <div className="gs-why2-item">
            <div className="gs-why2-icon">
              <i className="fa-solid fa-leaf"></i>
            </div>
            <h4>Quality</h4>
            <p>
              We ensure premium quality plants and materials for every project.
            </p>
          </div>

          <div className="gs-why2-item">
            <div className="gs-why2-icon">
              <i className="fa-solid fa-users"></i>
            </div>
            <h4>Personnel</h4>
            <p>Our expert team delivers professional and reliable service.</p>
          </div>

          <div className="gs-why2-item">
            <div className="gs-why2-icon">
              <i className="fa-solid fa-gear"></i>
            </div>
            <h4>Innovation</h4>
            <p>Creative and modern solutions tailored for your space.</p>
          </div>

          <div className="gs-why2-item">
            <div className="gs-why2-icon">
              <i className="fa-solid fa-heart"></i>
            </div>
            <h4>Commitment</h4>
            <p>We are dedicated to delivering excellence in every project.</p>
          </div>
        </div>
      </section>
      {/* ================= GARDEN FLOW ================= */}
      <section className="gs-flow">
        {/* HEADER */}
        <div className="gs-flow-header">
          <h2>Our Garden Process </h2>
        </div>

        {/* STEP 1 */}
        <div className="gs-flow-row">
          <div className="gs-flow-img">
            <img src="/images/garden/process1.png" alt="" />
          </div>
          <div className="gs-flow-content">
            <h3>Site Visit & Design Process</h3>
            <p>
              We begin by understanding your space in detail — from sunlight
              exposure and layout to your personal style preferences. Our
              experts conduct an on-site evaluation and craft a customized
              garden design that blends functionality with aesthetics, ensuring
              a perfect green transformation.
            </p>
          </div>
        </div>

        <div className="gs-flow-divider"></div>

        {/* STEP 2 */}
        <div className="gs-flow-row reverse">
          <div className="gs-flow-img">
            <img src="/images/garden/process2.png" alt="" />
          </div>
          <div className="gs-flow-content">
            <h3>Installation</h3>
            <p>
              Our installation process focuses on precision and quality. Using
              premium plants and materials, our team carefully brings your
              garden design to life. Every detail is executed with
              craftsmanship, ensuring durability, beauty, and a seamless natural
              integration into your space.
            </p>
          </div>
        </div>

        <div className="gs-flow-divider"></div>

        {/* STEP 3 */}
        <div className="gs-flow-row">
          <div className="gs-flow-img">
            <img src="/images/garden/process3.png" alt="" />
          </div>
          <div className="gs-flow-content">
            <h3>Plant Selection</h3>
            <p>
              Choosing the right plants is key to a thriving garden. We
              carefully select plants based on your environment, maintenance
              needs, and visual appeal. From indoor greens to outdoor
              landscapes, every plant is chosen to enhance your space while
              ensuring long-term sustainability.
            </p>
          </div>
        </div>

        <div className="gs-flow-divider"></div>

        {/* STEP 4 */}
        <div className="gs-flow-row reverse">
          <div className="gs-flow-img">
            <img src="/images/garden/process4.png" alt="" />
          </div>
          <div className="gs-flow-content">
            <h3>Garden Maintenance</h3>
            <p>
              A beautiful garden needs consistent care to stay vibrant. Our
              maintenance services include watering, pruning, and plant health
              checks to ensure your greenery stays fresh and lively. We help you
              maintain a lush, stress-free garden all year round.
            </p>
          </div>
        </div>
      </section>
      {/* ================= OUR PROJECTS ================= */}
      <section className="gs-projects">
        {/* HEADER */}
        <div className="gs-projects-header">
          <h2>Our Projects </h2>
          
        </div>

        {/* GRID */}
        <div className="gs-projects-grid">
          <div className="proj-item wide">
            <img src="/images/projects/p1.png" alt="" />
          </div>

          <div className="proj-item">
            <img src="/images/projects/p2.png" alt="" />
          </div>

          <div className="proj-item">
            <img src="/images/projects/p3.png" alt="" />
          </div>

          <div className="proj-item tall">
            <img src="/images/projects/p4.png" alt="" />
          </div>

          <div className="proj-item">
            <img src="/images/projects/p5.png" alt="" />
          </div>

          <div className="proj-item wide">
            <img src="/images/projects/p6.png" alt="" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default GardenServices;
