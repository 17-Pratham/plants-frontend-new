import "./Transform.css";

function Transform() {
  return (
    <section className="tf3-section">

      <div className="tf3-header">
        <h2 className="tf3-heading">Transform Your Space 🌿</h2>
      </div>

      <div className="tf3-container">

        {/* CARD */}
        <div className="tf3-card">
          <div className="tf3-img">
            <img src="/images/transform/balcony.png" className="before" />
            <img src="/images/transform/balcony1.png" className="after" />
            <span className="tf3-tag">Balcony</span>
          </div>
          <h3 className="tf3-title">Green Balcony Makeover</h3>
        </div>

        <div className="tf3-card">
          <div className="tf3-img">
            <img src="/images/transform/living.png" className="before" />
            <img src="/images/transform/living1.png" className="after" />
            <span className="tf3-tag">Living Room</span>
          </div>
          <h3 className="tf3-title">Elegant Living Upgrade</h3>
        </div>

        <div className="tf3-card">
          <div className="tf3-img">
            <img src="/images/transform/desk.png" className="before" />
            <img src="/images/transform/desk1.png" className="after" />
            <span className="tf3-tag">Workspace</span>
          </div>
          <h3 className="tf3-title">Minimal Desk Setup</h3>
        </div>

        <div className="tf3-card">
          <div className="tf3-img">
            <img src="/images/transform/bedroom.png" className="before" />
            <img src="/images/transform/bedroom1.png" className="after" />
            <span className="tf3-tag">Bedroom</span>
          </div>
          <h3 className="tf3-title">Cozy Green Corner</h3>
        </div>

      </div>
    </section>
  );
}

export default Transform;