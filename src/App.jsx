import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";
import PlantsPage from "./pages/PlantsPage";
import ProductDetail from "./pages/ProductDetail";
import GardenServices from "./pages/GardenServices";
import OffersPage from "./pages/OffersPage";
import Blogs from "./pages/Blogs";
import CheckoutPage from "./pages/CheckoutPage";
import TestSlider from "./pages/TestSlider";
import Test from "./pages/Test";
import Profile from "./pages/Profile";

import CartDrawer from "./components/cart/CartDrawer";

// 🔥 ADD THIS
// import { SearchProvider } from "./context/SearchContext";
// import SearchModal from "./components/SearchModal/SearchModal";

function App() {
  return (
    <Router>
      {/* <SearchProvider> */}

        {/* 🔥 GLOBAL MODAL */}
        

        <Navbar />
        {/* <SearchModal /> */}

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/plants" element={<PlantsPage />} />
            <Route path="/seeds" element={<PlantsPage />} />
            <Route path="/pots-and-planters" element={<PlantsPage />} />
            <Route path="/plant-care" element={<PlantsPage />} />
            <Route path="/garden-services" element={<GardenServices />} />
            <Route path="/gifts" element={<PlantsPage />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<BlogDetail />} />

            <Route path="/offers" element={<OffersPage />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/testslider" element={<TestSlider/>} />
            <Route path="/profile" element={<Profile/>} />
            <Route path="/test" element={<Test/>} />

          </Routes>
        </main>

        <CartDrawer />
        <Footer />

      {/* </SearchProvider> */}
    </Router>
  );
}

export default App;