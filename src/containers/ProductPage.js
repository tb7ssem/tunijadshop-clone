import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../api/mockApi";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useAppContext } from "../context/AppContext";
import "./ProductPage.css";

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useAppContext();

  useEffect(() => {
    fetchProductById(id).then(setProduct);
  }, [id]);

  if (!product) {
    return <div>Chargement...</div>;
  }

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = "https://via.placeholder.com/150?text=Produit";
  };

  return (
    <div className="product-page">
      <Header />
      <main className="product-page-content">
        <div className="product-detail-container">
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            onError={handleImageError}
          />
          <div className="product-info">
            <h1>{product.name}</h1>
            <p className="product-price">{product.price}</p>
            {product.oldPrice && (
              <p className="product-old-price">{product.oldPrice}</p>
            )}
            <p>{product.description}</p>
            <button
              className="add-to-cart-btn"
              onClick={() => addToCart(product)}
            >
              Ajouter au panier
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductPage;
