import "./Features.css";

function Features() {
  return (
    <section className="features">
      <div className="features-wrapper">

        {/* ITEM 1 */}
        <div className="feature-item reveal card-hover">
          <div className="feature-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 6h11v9H3zM14 9h3l4 4v2h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
            </svg>
          </div>

          <h3>AFFORDABLE NATIONWIDE SHIPPING</h3>
          <p>
            No size limit. We ship everywhere in India at the most affordable
            rates.
          </p>
        </div>

        {/* ITEM 2 */}
        <div className="feature-item reveal card-hover">
          <div className="feature-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
            </svg>
          </div>

          <h3>NEXT LEVEL SERVICE</h3>
          <p>
            Quick, efficient, helpful. In-store and remote support that actually
            works.
          </p>
        </div>

        {/* ITEM 3 */}
        <div className="feature-item reveal card-hover">
          <div className="feature-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2c4 3 6 6 6 10a6 6 0 0 1-12 0c0-4 2-7 6-10z" />
              <path d="M4 20h16" />
            </svg>
          </div>

          <h3>FREE CARE INSTRUCTIONS</h3>
          <p>
            Extensive plant care guides and expert knowledge for every plant
            lover.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Features;