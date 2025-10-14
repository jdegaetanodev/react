import React from 'react';
import ProductList from './ProductList';

const Home = () => {
  return (
    <div className="container">
      <div className="text-center my-5">
        <h2 className="display-6 fw-bold text-uppercase">Nuestras Novedades</h2>
        <p className="text-secondary fs-5">
          Explora los diseños más recientes y las tendencias de la temporada
        </p>
      </div>

      <ProductList order="asc" limit="6"/>
    </div>
  );
};

export default Home;
