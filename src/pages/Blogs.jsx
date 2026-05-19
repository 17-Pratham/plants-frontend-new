import React, { useState } from "react";
import { Link } from "react-router-dom";
import BlogSection from "../components/BlogSection";
import "./Blogs.css";

function Blogs() {
  const [category, setCategory] = useState("");

  const categories = [
    {
      name: "indoor",
      label: "Indoor Plants",
      image: "/images/blogs/indoor.png",
    },
    {
      name: "outdoor",
      label: "Outdoor Plants",
      image: "/images/blogs/outdoor.png",
    },
    {
      name: "care",
      label: "Plant Care",
      image: "/images/blogs/care.png",
    },
    {
      name: "tips",
      label: "Gardening Tips",
      image: "/images/blogs/tips.png",
    },
    {
      name: "services",
      label: "Garden Services",
      image: "/images/blogs/services.png",
    },
  ];

  return (
    <div className="blogs-page">
      {/* 🔥 BREADCRUMB */}
      <div className="blogs-breadcrumb">
        <Link to="/">Home</Link> /{" "}
        <span className="breadcrumb-all" onClick={() => setCategory("")}>
          Blogs
        </span>
        {category && (
          <>
            {" "}
            / <span className="active-cat">{category}</span>
          </>
        )}
      </div>

      {/* 🔥 HEADING */}
      <div className="blogs-header">
        <h1>Explore Our Blog </h1>
        <p>Learn, grow & get inspired with our plant knowledge.</p>
      </div>

      {/* 🔥 CATEGORY SECTION */}
      <div className="blog-categories">
        {/* TOP ROW (3 CARDS) */}
        <div className="category-row">
          {categories.slice(0, 3).map((cat) => (
            <div
              key={cat.name}
              className={`category-card ${
                category === cat.name ? "active" : ""
              }`}
              onClick={() => setCategory(cat.name)}
            >
              <img src={cat.image} alt={cat.label} />

              <div className="category-overlay">
                <h3>{cat.label}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM ROW (2 CARDS CENTER) */}
        <div className="category-row center">
          {categories.slice(3).map((cat) => (
            <div
              key={cat.name}
              className={`category-card ${
                category === cat.name ? "active" : ""
              }`}
              onClick={() => setCategory(cat.name)}
            >
              <img src={cat.image} alt={cat.label} />

              <div className="category-overlay">
                <h3>{cat.label}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 BLOGS */}
      <div className="blogs-content">
        <BlogSection category={category} />
      </div>
    </div>
  );
}

export default Blogs;
