import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./TestSlider.css";

const plants = [
  {
    name: "Chlorophytum Comosum",
    img: "/images/promo/card1.png",
    desc: "Purify the air in your home by absorbing toxins."
  },
  {
    name: "Dracaena Trifasciata",
    img: "/images/promo/card2.png",
    desc: "Low maintenance indoor plant with modern look."
  },
  {
    name: "Crassula Ovata",
    img: "/images/promo/card3.png",
    desc: "Brings good luck and positive energy."
  },
  {
    name: "Haworthiopsis",
    img: "/images/promo/combo.png",
    desc: "Compact succulent perfect for desks."
  }
];

export default function HeroUltra() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const i = setInterval(() => {
      setIndex((prev) => (prev + 1) % plants.length);
    }, 3000);
    return () => clearInterval(i);
  }, []);

  const get = (i) => plants[(index + i) % plants.length];

  return (
    <section className="hero-ultra">

      {/* LEFT BIG CARD */}
      <div className="hero-left">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            className="big-card"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ duration: 0.6 }}
          >
            <img src={get(0).img} alt="" />
            <div className="big-info">
              <h2>{get(0).name}</h2>
              <p>{get(0).desc}</p>
              <button>Know more →</button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* RIGHT TEXT */}
      <div className="hero-text">
        <span>Go green.</span>
        <h1>The world of plants</h1>
        <p>
          Discover everything you need to know about your plants,
          treat them with care and they will take care of you.
        </p>
      </div>

      {/* RIGHT SMALL SLIDER */}
      <div className="hero-right">
        <motion.div
          className="slider-track"
          animate={{ x: `-${index * 220}px` }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {plants.map((p, i) => (
            <div className="small-card" key={i}>
              <img src={p.img} alt="" />
              <p>{p.name}</p>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}