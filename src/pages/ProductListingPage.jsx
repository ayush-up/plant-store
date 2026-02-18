import React from 'react';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import { plants } from '../data/plants';

const ProductListingPage = () => {
  const categories = ['Indoor', 'Succulents', 'Flowering'];

  return (
    <div className="product-listing-page">
      <Header />
      <div className="container">
        <h1 className="page-title">Our Plants</h1>
        
        {categories.map(category => (
          <section key={category} className="category-section">
            <h2 className="category-title">{category} Plants</h2>
            <div className="product-grid">
              {plants
                .filter(plant => plant.category === category)
                .map(plant => (
                  <ProductCard key={plant.id} plant={plant} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default ProductListingPage;
