import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const FavoritesPage = () => (
  <div>
    <Header />
    <main style={{ padding: '20px' }}>
      <h1>Vos Favoris</h1>
      <p>Vous n'avez pas encore de favoris.</p>
    </main>
    <Footer />
  </div>
);

export default FavoritesPage;
