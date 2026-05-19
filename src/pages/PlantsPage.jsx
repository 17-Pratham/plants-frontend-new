import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";
import "./PlantsPage.css";
import { useCart } from "../context/CartContext";

function PlantsPage() {
  const [products, setProducts] = useState([]);
  const location = useLocation();
  const { addToCart, setCartOpen } = useCart(); // ✅ FIX

  const params = new URLSearchParams(location.search);
  const category = params.get("category");
  const path = location.pathname;
  const parentCategory = path.split("/")[1];

  useEffect(() => {
    if (category) {
      axios
        .get(`http://https://plants-backend-zis5.onrender.com/api/products/category/${category}/`)
        .then((res) => setProducts(res.data))
        .catch(console.log);
    } else if (parentCategory) {
      axios
        .get(`http://https://plants-backend-zis5.onrender.com/api/products/by-parent/${parentCategory}/`)
        .then((res) => setProducts(res.data))
        .catch(console.log);
    }
  }, [category, parentCategory]);

  return (
    <div className="plants-page">

      {/* HEADER */}
      <div className="plants-header">
        <div className="breadcrumb">
          <Link to="/">Home</Link>

          {parentCategory && (
            <>
              {" / "}
              <Link to={`/${parentCategory}`}>
                {parentCategory.replaceAll("-", " ")}
              </Link>
            </>
          )}

          {category && (
            <>
              {" / "}
              <span>{category.replaceAll("-", " ")}</span>
            </>
          )}
        </div>

        <h1 className="plants-heading">
          {category ? category.replaceAll("-", " ") : parentCategory}
        </h1>

        <p className="plants-subtext">
          Discover premium products for your space
        </p>
      </div>

      {/* GRID */}
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">

            {/* IMAGE */}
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
              {product.badge_text ? (
                <div className="pb-badge">{product.badge_text}</div>
              ) : product.discount_percentage ? (
                <div className="pb-badge">
                  {product.discount_percentage}% OFF
                </div>
              ) : null}
              <div className="rating-badge">⭐ {product.rating}</div>
            </Link>

            {/* INFO */}
            <div className="product-info">

              <Link to={`/product/${product.slug}`} className="product-title">
                {product.title}
              </Link>
               {product.tag && <div className="pb-tag">{product.tag}</div>}

              <div className="price">₹{product.price}</div>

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

export default PlantsPage;