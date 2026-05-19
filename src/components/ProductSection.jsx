import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./ProductSection.css";
import { useCart } from "../context/CartContext";

function ProductSection({ title, slug }) {
  const [products, setProducts] = useState([]);
  const { addToCart, setCartOpen } = useCart(); // ✅ FIX

  useEffect(() => {
    axios
      .get(`http://https://plants-backend-zis5.onrender.com/api/products/category/${slug}/`)
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => console.log(err));
  }, [slug]);

  return (
    <section className="pb-section">
      <h1 className="pb-heading">{title}</h1>

      <div className="pb-container">
        {products.length === 0 && (
          <p style={{ textAlign: "center" }}>No products found</p>
        )}

        {products.slice(0, 4).map((product) => (
          <div key={product.id} className="pb-card"> {/* ✅ LINK REMOVE */}

            {/* IMAGE CLICKABLE */}
            <Link to={`/product/${product.slug}`} className="pb-img-box">
              <img
                src={
                  product.image
                    ? `http://https://plants-backend-zis5.onrender.com${product.image}`
                    : "/placeholder.png"
                }
                alt={product.title}
              />

              {product.badge_text ? (
                <div className="pb-badge">{product.badge_text}</div>
              ) : product.discount_percentage ? (
                <div className="pb-badge">
                  {product.discount_percentage}% OFF
                </div>
              ) : null}

              <div className="pb-rating">⭐ {product.rating}</div>
            </Link>

            {/* CONTENT */}
            <div className="pb-content">

              <Link to={`/product/${product.slug}`} className="pb-title">
                {product.title}
              </Link>

              {product.tag && <div className="pb-tag">{product.tag}</div>}

              <div className="pb-price">
                ₹{product.price}
                {product.old_price && (
                  <span className="pb-old">₹{product.old_price}</span>
                )}
              </div>

              {/* BUTTON */}
              <button
                className="btn"
                onClick={() => {
                  addToCart({
                    id: product.id || product.slug,
                    title: product.title,
                    price: Number(product.price),
                    old_price: product.old_price
                      ? Number(product.old_price)
                      : null,
                    image: product.image?.startsWith("http")
                      ? product.image
                      : `http://https://plants-backend-zis5.onrender.com${product.image}`,
                    variant: product.tag || "",
                  });

                  setCartOpen(true); // ✅ FIX
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {products.length >= 4 && (
        <div className="pb-view-more">
          <Link to={`/plants?category=${slug}`} className="pb-view-btn">
            View More →
          </Link>
        </div>
      )}
    </section>
  );
}

export default ProductSection;