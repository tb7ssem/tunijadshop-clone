import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProducts, fetchCategories } from "../api/mockApi";
import "./ProductsSection.css";

const ProductsSection = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchCategories().then(setCategories);
    fetchProducts().then(setProducts);
  }, []);

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = "https://via.placeholder.com/150?text=Produit";
  };

  const handleCategoryImgError = (e) => {
    e.target.onerror = null;
    e.target.src = "https://via.placeholder.com/150?text=Categorie";
  };

  return (
    <section className="products-section">
      <div className="category-grid">
        {categories.map((category, index) => (
          <div key={index} className="category-item">
            <img
              src={category.image}
              alt={category.name}
              onError={handleCategoryImgError}
            />
            <h3>{category.name}</h3>
            <p>{category.count}</p>
          </div>
        ))}
      </div>

      <h2>Les Bonnes Affaires</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-item">
            <Link to={`/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.name}
                onError={handleImageError}
              />
              <h3>{product.name}</h3>
            </Link>
            <p className="old-price">{product.oldPrice}</p>
            <p className="price">{product.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductsSection;
