import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./OffersPage.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function OffersPage() {
  const [products, setProducts] = useState([]);
  const { addToCart, setCartOpen } = useCart();
  const [copied, setCopied] = useState("");
  const navigate = useNavigate();

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(text);

    setTimeout(() => {
      setCopied("");
    }, 2000);
  };

  useEffect(() => {
    axios
      .get("http://https://plants-backend-zis5.onrender.com/api/products/")
      .then((res) => {
        const discounted = res.data.filter((p) => p.has_discount === true);
        setProducts(discounted);
      })
      .catch(console.log);
  }, []);

  return (
    <div className="offers-page">
      {/* HEADER */}
      <div className="plants-header">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <span>Offers</span>
        </div>

        <h1 className="plants-heading">Special Offers & Discounts</h1>

        <p className="plants-subtext">
          Save more on your favorite plants and gardening essentials.
        </p>
      </div>

      {/* OFFER CARDS */}
      <div className="offer-cards">
        <div className="offer-card">
          <span className="offer-tag">FREE SHIPPING</span>
          <h3>Free Shipping</h3>
          <p>Free shipping on all orders above ₹499.</p>
          <div className="offer-code">✔ Offer applied at checkout</div>
          <button className="offer-btn" onClick={() => navigate("/plants")}>
            Shop Now
          </button>
        </div>

        <div className="offer-card">
          <span className="offer-tag">10% OFF</span>
          <h3>Get 10% OFF</h3>
          <p>Get 10% off on orders above ₹1499</p>
          <div className="offer-code">
            SAVE10
            <button onClick={() => handleCopy("SAVE10")}>
              {copied === "SAVE10" ? "Copied!" : "Copy"}
            </button>
          </div>
         <button className="offer-btn" onClick={() => navigate("/plants")}>
            Shop Now
          </button>
        </div>
      </div>

      {/* HERO BANNER */}
      <div className="offer-hero">
        {/* <div className="offer-hero-content">
          <h2>Grow More. Spend Less.</h2>
          <p>Upgrade your garden with premium plants at unbeatable prices.</p>
          <Link to="/shop" className="hero-btn">Explore Now</Link>
        </div> */}
      </div>

      {/* PRODUCTS */}
      <h2 className="offer-products-heading">Discounted Products</h2>

      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <Link to={`/product/${product.slug}`} className="product-img">
              <img
                src={
                  product.image
                    ? product.image.startsWith("http")
                      ? product.image
                      : `http://https://plants-backend-zis5.onrender.com${product.image}`
                    : "/placeholder.png"
                }
                alt={product.title}
              />

              {product.discount_percentage && (
                <div className="pb-badge">
                  {product.discount_percentage}% OFF
                </div>
              )}

              <div className="rating-badge">⭐ {product.rating}</div>
            </Link>

            <div className="product-info">
              <Link to={`/product/${product.slug}`} className="product-title">
                {product.title}
              </Link>

              {product.tag && <div className="pb-tag">{product.tag}</div>}

              <div className="price">
                ₹{product.price}
                {product.old_price && <span>₹{product.old_price}</span>}
              </div>

              <button
                className="btn"
                onClick={() => {
                  addToCart({
                    id: product.id,
                    title: product.title,
                    price: Number(product.price),
                    old_price: product.old_price
                      ? Number(product.old_price)
                      : null,
                    image: product.image?.startsWith("http")
                      ? product.image
                      : `http://https://plants-backend-zis5.onrender.com${product.image}`,
                  });

                  setCartOpen(true);
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OffersPage;
