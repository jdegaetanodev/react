import React from 'react';
import ProductList from './ProductList';

const Hombres = () => {
  return (
    <div className="container">


      <div className="text-center my-5">
        <h2 className="display-6 fw-bold text-uppercase">
          COLECCIÓN URBANA MASCULINA
        </h2>
        <p className="text-secondary fs-5">
          Prendas esenciales para un look moderno y funcional en la ciudad.
        </p>
      </div>

      <ProductList category="men's clothing" />
    </div>
  );
};

export default Hombres;
