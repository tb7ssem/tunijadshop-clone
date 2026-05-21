import React from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import ProductsSection from "../components/ProductsSection";
import CTAButtons from "../components/CTAButtons";
import Footer from "../components/Footer";
import "./HomePage.css";

const HomePage = () => {
  return (
    <div className="home-page">
      <Header />
      <main>
        <HeroSection
          title="BIENVENUE CHEZ TUNIJAD SHOP"
          subtitle="Découvrez nos meilleures offres sur les accessoires et téléviseurs."
          buttonText="Acheter maintenant"
        />
        <ProductsSection />
        <CTAButtons />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
