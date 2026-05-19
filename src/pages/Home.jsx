import Hero from "../components/Hero";
import Features from "../components/Features";
import Transform from "../components/Transform";
import PromoSection from "../components/PromoSection";
import WhyChooseUs from "../components/WhyChooseUs";
import ProductSection from "../components/ProductSection";
import BlogSection from "../components/BlogSection";
import PromoCards from "../components/PromoCards";
import ExoticBanner from "../components/ExoticBanner";
import ProjectsPreview from "../components/ProjectsPreview";

function Home() {
  return (
    <>
      <Hero />
      <PromoCards />
      <Transform />
      <ProductSection title="Plant Bundles" slug="plant-bundles" />
      <ExoticBanner
        img="/images/banner/bg-banner3.png"
        // title="Explore our curated collection of exotic plants"
        // desc="The allure of exotic plants with their vibrant colors & captivating foliage.
        //         From tropical wonders to rare specimens."
        // btn="Contact us →"
      />
      <ProductSection
        title="XL Plants Collection"
        slug="xl-plants-collection"
      />
      <PromoSection />
      <Features />
      <ProductSection title="Plant Care" slug="care" />
      <WhyChooseUs />
      <BlogSection limit={3} />
      <ExoticBanner
        img="/images/banner/bg-banner4.png"
        btn="Contact us →"
      />
      <ProjectsPreview />
      
    </>
  );
}

export default Home;
