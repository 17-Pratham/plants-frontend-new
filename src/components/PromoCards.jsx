import "./PromoCards.css";
import { Link } from "react-router-dom";

const PromoCards = () => {
  const data = [
    {
      tag: "Best Selling",
      title: ["Plant", "For Healthy"],
      img: "/images/promo/card1.png",
      link: "/plants?category=best-selling",
    },
    {
      tag: "Top Products",
      title: ["Plant", "For Home"],
      img: "/images/promo/card2.png",
      link: "/plants?category=top-products",
    },
    {
      tag: "Top Rated",
      title: ["Plant", "For Office"],
      img: "/images/promo/card3.png",
      link: "/plants?category=top-rated",
    },
  ];

  return (
    <section className="hs-section">
      <div className="hs-container">
        {data.map((item, i) => (
          <Link
            to={item.link}
            className="hs-card"
            key={i}
          >
            <img src={item.img} alt="" />

            <div className="hs-overlay">
              <span className="hs-tag">— {item.tag}</span>

              <h2>
                {item.title.map((line, idx) => (
                  <span key={idx}>
                    {line}
                    <br />
                  </span>
                ))}
              </h2>

              <div className="hs-btn">
                <span className="circle"></span>
                SHOP NOW
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default PromoCards;