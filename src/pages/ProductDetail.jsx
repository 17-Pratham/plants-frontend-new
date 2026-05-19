import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import "./ProductDetail.css";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { slug } = useParams();
  const { addToCart, setIsOpen } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    axios
      .get(`http://https://plants-backend-zis5.onrender.com/api/products/detail/${slug}/`)
      .then((res) => {
        setProduct(res.data);

        return axios.get(
          `http://https://plants-backend-zis5.onrender.com/api/products/category/${res.data.category.slug}/`,
        );
      })
      .then((res) => {
        const filtered = res.data.filter((p) => p.slug !== slug);
        setRelated(filtered.slice(0, 4));
      })
      .catch((err) => console.log(err));
  }, [slug]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="pd-page">
      {/* 🔥 BREADCRUMB */}
      <div className="pd-breadcrumb">
        <Link to="/">Home</Link> /{" "}
        <Link to={`/plants?category=${product.category.slug}`}>
          {product.category.name}
        </Link>{" "}
        / {product.title}
      </div>

      <div className="pd-main">
        {/* LEFT */}
        <div className="pd-left">
          <img
            src={
              product.image?.startsWith("http")
                ? product.image
                : `http://https://plants-backend-zis5.onrender.com${product.image}`
            }
            alt={product.title}
          />
        </div>

        {/* RIGHT */}
        <div className="pd-right">
          <h1 className="pd-title">{product.title}</h1>

          <div className="pd-rating">
            {[1, 2, 3, 4, 5].map((i) => {
              const rating = product.rating || 0;

              return (
                <span
                  key={i}
                  className={`star ${
                    i <= Math.floor(rating)
                      ? "full"
                      : i - rating < 1
                        ? "half"
                        : "empty"
                  }`}
                >
                  ★
                </span>
              );
            })}

            <span className="rating-number">({product.rating})</span>
          </div>

          <div className="pd-price-wrap">
            <div className="pd-price-main">
              <span className="pd-price">₹{product.price}</span>

              {product.old_price && (
                <span className="pd-discount">
                  (
                  {Math.round(
                    ((product.old_price - product.price) / product.old_price) *
                      100,
                  )}
                  % OFF )
                </span>
              )}
            </div>

            {product.old_price && (
              <div className="pd-mrp">
                MRP <span className="pd-old">₹{product.old_price}</span>{" "}
                Inclusive of all taxes
              </div>
            )}
          </div>

          {/* ✅ SHORT DESCRIPTION */}
          {product.description && (
            <p className="pd-short-desc">{product.description}</p>
          )}

          <div className="pd-meta">
            {product.tag && <span className="pd-chip tag">{product.tag}</span>}

            {product.stock > 0 ? (
              <span className="pd-chip stock">
                ● In Stock ({product.stock} left)
              </span>
            ) : (
              <span className="pd-chip stock out">● Out of Stock</span>
            )}
          </div>

          {/* ✅ SHIPPING + DELIVERY (NO BOX) */}
          {product.delivery_info && (
            <div className="pd-delivery-line">
              <span className="delivery-label">Estimated Delivery By:</span>
              <span className="delivery-date">{product.delivery_info}</span>
            </div>
          )}

          {/* ACTIONS */}
          <div className="pd-actions">
            <div className="pd-qty">
              <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>

            <button
              className="btn"
              onClick={(e) => {
                e.preventDefault();
                addToCart(product);
                setIsOpen(true);
              }}
            >
              Add to Cart
            </button>
            <button className="pd-buy">Buy Now</button>
          </div>

          <div className="pd-trust-strip">
            <a href="#" className="trust-item">
              <div className="trust-icon">🔄</div>
              <p>7 Days Replacement</p>
            </a>

            <a href="#" className="trust-item">
              <div className="trust-icon">💳</div>
              <p>Cash on Delivery</p>
            </a>

            <a href="#" className="trust-item">
              <div className="trust-icon">📞</div>
              <p>Customer Support</p>
            </a>
          </div>

          {/* ✅ ABOUT (AFTER BUTTONS) */}
          {product.about_product && (
            <div className="pd-about-box">
              <h4>About the Product</h4>
              <ul className="pd-about">
                {product.about_product.split("\n").map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          {/* 🌿 SPECIFICATIONS (AFTER ABOUT) */}

          {product.category?.slug.includes("plant") && product.plant_spec && (
            <div className="pd-care-box">
              <h4>Plant Care Guide</h4>

              <details>
                <summary>
                  <div className="spec-row">
                    <div className="spec-left">
                      <span className="spec-icon">💧</span>
                      <div className="spec-text">
                        <span className="spec-title">Watering</span>
                        <span className="spec-sub">Care Info</span>
                      </div>
                    </div>
                    <span className="spec-arrow"></span>
                  </div>
                </summary>
                <p>{product.plant_spec.water}</p>
              </details>

              <details>
                <summary>
                  <div className="spec-row">
                    <div className="spec-left">
                      <span className="spec-icon">🌞</span>
                      <div className="spec-text">
                        <span className="spec-title">Sunlight</span>
                        <span className="spec-sub">Light Requirement</span>
                      </div>
                    </div>
                    <span className="spec-arrow"></span>
                  </div>
                </summary>
                <p>{product.plant_spec.sunlight}</p>
              </details>

              <details>
                <summary>
                  <div className="spec-row">
                    <div className="spec-left">
                      <span className="spec-icon">🌫</span>
                      <div className="spec-text">
                        <span className="spec-title">Humidity</span>
                        <span className="spec-sub">Environment</span>
                      </div>
                    </div>
                    <span className="spec-arrow"></span>
                  </div>
                </summary>
                <p>{product.plant_spec.humidity}</p>
              </details>

              <details>
                <summary>
                  <div className="spec-row">
                    <div className="spec-left">
                      <span className="spec-icon">⚙</span>
                      <div className="spec-text">
                        <span className="spec-title">Difficulty</span>
                        <span className="spec-sub">Maintenance Level</span>
                      </div>
                    </div>
                    <span className="spec-arrow"></span>
                  </div>
                </summary>
                <p>{product.plant_spec.difficulty}</p>
              </details>
            </div>
          )}

          {product.category?.slug.includes("pot") && product.pot_spec && (
            <div className="pd-care-box">
              <h4>Pot Details</h4>

              <details>
                <summary>
                  <div className="spec-row">
                    <div className="spec-left">
                      <span className="spec-icon">🧱</span>
                      <div className="spec-text">
                        <span className="spec-title">Material</span>
                        <span className="spec-sub">Build Quality</span>
                      </div>
                    </div>
                    <span className="spec-arrow"></span>
                  </div>
                </summary>
                <p>{product.pot_spec.material}</p>
              </details>

              <details>
                <summary>
                  <div className="spec-row">
                    <div className="spec-left">
                      <span className="spec-icon">📏</span>
                      <div className="spec-text">
                        <span className="spec-title">Size</span>
                        <span className="spec-sub">Dimensions</span>
                      </div>
                    </div>
                    <span className="spec-arrow"></span>
                  </div>
                </summary>
                <p>{product.pot_spec.size}</p>
              </details>

              <details>
                <summary>
                  <div className="spec-row">
                    <div className="spec-left">
                      <span className="spec-icon">💧</span>
                      <div className="spec-text">
                        <span className="spec-title">Drainage</span>
                        <span className="spec-sub">Water Flow</span>
                      </div>
                    </div>
                    <span className="spec-arrow"></span>
                  </div>
                </summary>
                <p>{product.pot_spec.drainage ? "Yes" : "No"}</p>
              </details>
            </div>
          )}

          {product.category?.slug.includes("care") && product.care_spec && (
            <div className="pd-care-box">
              <h4>Usage Guide</h4>

              <details>
                <summary>
                  <div className="spec-row">
                    <div className="spec-left">
                      <span className="spec-icon">🧪</span>
                      <div className="spec-text">
                        <span className="spec-title">How to Use</span>
                        <span className="spec-sub">Instructions</span>
                      </div>
                    </div>
                    <span className="spec-arrow"></span>
                  </div>
                </summary>
                <p>{product.care_spec.usage}</p>
              </details>

              <details>
                <summary>
                  <div className="spec-row">
                    <div className="spec-left">
                      <span className="spec-icon">⚖</span>
                      <div className="spec-text">
                        <span className="spec-title">Weight</span>
                        <span className="spec-sub">Product Info</span>
                      </div>
                    </div>
                    <span className="spec-arrow"></span>
                  </div>
                </summary>
                <p>{product.care_spec.weight}</p>
              </details>

              <details>
                <summary>
                  <div className="spec-row">
                    <div className="spec-left">
                      <span className="spec-icon">🔁</span>
                      <div className="spec-text">
                        <span className="spec-title">Frequency</span>
                        <span className="spec-sub">Usage Cycle</span>
                      </div>
                    </div>
                    <span className="spec-arrow"></span>
                  </div>
                </summary>
                <p>{product.care_spec.frequency}</p>
              </details>
            </div>
          )}

          {/* 🔁 RETURN + INCLUDED */}
          {(product.return_policy || product.included_items) && (
            <div className="pd-extra-clean">
              {product.return_policy && (
                <div className="return-banner">
                  <div className="return-text">{product.return_policy}</div>
                  <div className="return-icon">🌱</div>
                </div>
              )}

              {product.included_items && (
                <p className="included-items">📦 {product.included_items}</p>
              )}
            </div>
          )}
        </div>
      </div>
      {product.faqs && product.faqs.length > 0 && (
        <div className="pd-faq">
          <h2 className="faq-title">FAQs</h2>

          <div className="faq-list">
            {product.faqs.map((faq, i) => (
              <details key={i} className="faq-item">
                <summary>
                  <span>{faq.question}</span>
                  <span className="faq-icon"></span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      )}

      {/* RELATED */}
      <div className="pd-related">
        <h2>Similar Products</h2>

        <div className="related-grid">
          {related.map((item) => (
            <Link
              to={`/product/${item.slug}`}
              key={item.id}
              className="related-card"
            >
              <div className="related-img">
                <img
                  src={`http://https://plants-backend-zis5.onrender.com${item.image}`}
                  alt={item.title}
                />

                {item.badge_text ? (
                  <span className="badge">{item.badge_text}</span>
                ) : item.discount_percentage ? (
                  <span className="badge">{item.discount_percentage}% OFF</span>
                ) : null}

                <div className="rating-badge">⭐ {item.rating}</div>
              </div>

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

                <button
                  className="btn"
                  onClick={(e) => {
                    e.preventDefault();
                    addToCart(product);
                    setIsOpen(true);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
