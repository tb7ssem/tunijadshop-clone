import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CartPage = () => (
  <div>
    <Header />
    <main style={{ padding: '20px' }}>
      <h1>Votre Panier</h1>
      <p>Votre panier est vide.</p>
    </main>
    <Footer />
  </div>
);

export default CartPage;
