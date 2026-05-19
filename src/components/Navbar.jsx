import { useEffect, useRef, useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
// import { useSearch } from "../context/SearchContext";

function Navbar() {
  const [hideHeader, setHideHeader] = useState(false);
  const [hideOffer, setHideOffer] = useState(false);
  const lastScroll = useRef(0);
  // const { openSearch } = useSearch();
  // SCROLL EFFECT (same)
  useEffect(() => {
    const handleScroll = () => {
      let currentScroll = window.pageYOffset;

      if (currentScroll > lastScroll.current && currentScroll > 100) {
        setHideHeader(true);
      } else {
        setHideHeader(false);
      }

      if (window.scrollY > 10) {
        setHideOffer(true);
      } else {
        setHideOffer(false);
      }

      lastScroll.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* TOP OFFER */}
      <div className={`top-offer-bar ${hideOffer ? "hide-offer" : ""}`}>
        <div className="offer-wrapper">
          <div className="offer-left">Free Delivery Above ₹499 | Shop Now</div>
          <div className="offer-center">🌿 Get 4 Plants @ Just ₹699!</div>
          <div className="offer-right">Next Day Delivery Available</div>
        </div>
      </div>

      {/* HEADER */}
      <header
        className={`header-wrapper ${hideHeader ? "header-hidden" : ""} ${hideOffer ? "no-offer" : ""}`}
      >
        <div className="navbar-row">
          {/* LEFT LOGO */}
          <div className="logo">
            <Link to="/">
              <img src="/images/logo/image.png" alt="logo" />
            </Link>
          </div>

          {/* CENTER NAV */}
          <nav className="nav-center">
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>

              {/* SHOP MEGA */}
              <li className="mega">
                <span>Shop</span>

                <div className="mega-menu">
                  {/* PLANTS */}
                  <div>
                    <Link to="/plants" className="nav-link">
                      PLANTS
                    </Link>
                    <li>
                      <Link
                        to="/plants?category=xl-plants-collection"
                        className="dropdown-item"
                      >
                        XL Plants
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/plants?category=indoor-plants"
                        className="dropdown-item"
                      >
                        Indoor Plants
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/plants?category=flowering-plants"
                        className="dropdown-item"
                      >
                        Flowering Plants
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/plants?category=low-maintenance-plants"
                        className="dropdown-item"
                      >
                        Low Maintenance
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/plants?category=air-purifying-plants"
                        className="dropdown-item"
                      >
                        Air Purifying
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/plants?category=low-light-plants"
                        className="dropdown-item"
                      >
                        Low Light
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/plants?category=medicinal-plants"
                        className="dropdown-item"
                      >
                        Medicinal
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/plants?category=pet-friendly-plants"
                        className="dropdown-item"
                      >
                        Pet Friendly
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/plants?category=fruit-plants"
                        className="dropdown-item"
                      >
                        Fruit Plants
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/plants?category=plant-bundles"
                        className="dropdown-item"
                      >
                        Bundles
                      </Link>
                    </li>
                  </div>

                  {/* SEEDS */}
                  <div>
                    <Link to="/seeds" className="nav-link">
                      SEEDS
                    </Link>
                    <li>
                      <Link
                        to="/seeds?category=flower-seeds"
                        className="dropdown-item"
                      >
                        Flower Seeds
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/seeds?category=vegetable-seeds"
                        className="dropdown-item"
                      >
                        Vegetable Seeds
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/seeds?category=microgreen-seeds"
                        className="dropdown-item"
                      >
                        Microgreen Seeds
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/seeds?category=herb-seeds"
                        className="dropdown-item"
                      >
                        Herb Seeds
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/seeds?category=flower-bulbs"
                        className="dropdown-item"
                      >
                        Flower Bulbs
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/seeds?category=fruit-seeds"
                        className="dropdown-item"
                      >
                        Fruit Seeds
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/seeds?category=tree-grass-seeds"
                        className="dropdown-item"
                      >
                        Tree & Grass Seeds
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/seeds?category=seeds-kits"
                        className="dropdown-item"
                      >
                        Seeds Kits
                      </Link>
                    </li>
                  </div>

                  {/* POTS */}
                  <div>
                    <Link to="/pots-and-planters" className="nav-link">
                      POTS & PLANTERS
                    </Link>
                    <li>
                      <Link
                        to="/pots-and-planters?category=plastic-pots"
                        className="dropdown-item"
                      >
                        Plastic Pots
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/pots-and-planters?category=ceramic-pots"
                        className="dropdown-item"
                      >
                        Ceramic Pots
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/pots-and-planters?category=metal-planters"
                        className="dropdown-item"
                      >
                        Metal Planters
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/pots-and-planters?category=wooden-planters"
                        className="dropdown-item"
                      >
                        Wooden Planters
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/pots-and-planters?category=3d-printed-pots"
                        className="dropdown-item"
                      >
                        3D Printed Pots
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/pots-and-planters?category=hanging-planters"
                        className="dropdown-item"
                      >
                        Hanging Planters
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="pots-and-planters?category=plant-stands"
                        className="dropdown-item"
                      >
                        Plant Stands
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/pots-and-planters?category=seedling-trays"
                        className="dropdown-item"
                      >
                        Seedling Trays
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="pots-and-planters?category=basket-planters"
                        className="dropdown-item"
                      >
                        Basket Planters
                      </Link>
                    </li>
                  </div>

                  {/* CARE */}
                  <div>
                    <Link to="/plant-care" className="nav-link">
                      PLANT CARE
                    </Link>
                    <li>
                      <Link
                        to="/plant-care?category=potting-mix-fertilizers"
                        className="dropdown-item"
                      >
                        Potting Mix & Fertilizers
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/plant-care?category=garden-tools"
                        className="dropdown-item"
                      >
                        Garden Tools
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/plant-care?category=watering-tools"
                        className="dropdown-item"
                      >
                        Watering Tools & Accessories
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/plant-care?category=garden-decor"
                        className="dropdown-item"
                      >
                        Garden Decor & Accessories
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/plant-care?category=pest-control"
                        className="dropdown-item"
                      >
                        Pest Control
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/plant-care?category=video-consultation"
                        className="dropdown-item"
                      >
                        Video Consultation - Doctor Green
                      </Link>
                    </li>
                  </div>
                </div>
              </li>

              <li>
                <Link to="/garden-services">Garden Services</Link>
              </li>
              <li>
                <Link to="/gifts">Gifts</Link>
              </li>
              <li>
                <Link to="/blogs">Blogs</Link>
              </li>
              <li>
                <Link to="/offers">Offers</Link>
              </li>
            </ul>
          </nav>

          {/* RIGHT ICONS */}
          <div className="nav-icons">
            <i className="fa-solid fa-magnifying-glass"></i>
            {/* <i
              onClick={() => setIsSearchOpen(true)}
              className="fa-solid fa-magnifying-glass"
            ></i> */}
            <i className="fa-regular fa-user"></i>
            <i className="fa-regular fa-heart"></i>
            <i className="fa-solid fa-bag-shopping"></i>
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;
