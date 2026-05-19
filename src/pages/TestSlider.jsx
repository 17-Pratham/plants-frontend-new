import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./TestSlider.css";

const plants = [
  {
    name: "Dracaena",
    img: "/images/promo/card1.png",
    desc: "Low maintenance indoor plant."
  },
  {
    name: "Crassula",
    img: "/images/promo/card2.png",
    desc: "Brings good luck and positivity."
  },
  {
    name: "Chlorophytum",
    img: "/images/promo/card3.png",
    desc: "Air purifying plant."
  },
  {
    name: "Haworthiopsis",
    img: "/images/promo/combo.png",
    desc: "Compact succulent perfect for desks."
  },
  {
    name: "Haworthiopsis",
    img: "/images/promo/seed.png",
    desc: "Compact succulent perfect for desks."
  }
];

export default function HeroUltra() {
  const [index, setIndex] = useState(0);
  const [x, setX] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      slide();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const slide = () => {
    setX(-220); // slide left

    setTimeout(() => {
      setIndex((prev) => (prev + 1) % plants.length);
      setX(0); // reset
    }, 500);
  };

  const current = plants[index];
  const visible = [1, 2, 3, 4].map(
    (i) => plants[(index + i) % plants.length]
  );

  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      {/* TEXT */}
      <section className="plant-hero">

      {/* overlay */}
      <div className="plant-overlay"></div>

      {/* CONTENT */}
      <div className="plant-container">

        <span className="plant-tag">🌿 PREMIUM INDOOR PLANTS</span>

        <h1 className="plant-heading">
          Bring Nature <br />
          Into Your <span>Everyday</span>
        </h1>

        <p className="plant-desc">
          Handpicked plants that purify the air, elevate your space
          and calm your mind.
        </p>

        <div className="plant-buttons">
          <a className="plant-btn">Shop Now</a>
          <a className="plant-outline">Explore Collection →</a>
        </div>

        {/* FEATURES */}
        <div className="plant-features">
          <span>🌱 Air Purifying</span>
          <span>🪴 Easy to Maintain</span>
          <span>♻️ Sustainable</span>
        </div>

      </div>

    </section>

      {/* BOTTOM */}
      <div className="bottom-row">

        {/* BIG CARD */}
        <div className="hero-card">
          <img src={current.img} />
          <h2>{current.name}</h2>
          <p>{current.desc}</p>
        </div>

        {/* SLIDER */}
        <div className="slider">
          <motion.div
            className="track"
            animate={{ x }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {visible.map((p, i) => (
              <div className="mini" key={i}>
                <img src={p.img} />
                <p>{p.name}</p>
              </div>
            ))}
          </motion.div>
        </div>

      </div>

    </section>
  );
}