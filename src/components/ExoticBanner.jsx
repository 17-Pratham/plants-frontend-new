import "./ExoticBanner.css";

const ExoticBanner = ({ img, title, desc, btn }) => {
  return (
    <section className="exotic-banner">
      <div className="exotic-container">

        <img src={img} alt="" className="exotic-img" />

        <div className="exotic-overlay">
          <div className="exotic-content">

            <h2>{title}</h2>

            <p>{desc}</p>

            <button className="exotic-btn">
              {btn}
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ExoticBanner;