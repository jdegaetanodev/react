import React from 'react';
import ProductList from './ProductList';

const Ofertas = () => {
  return (
    <div className="container">
      <div className="text-center my-5">
        <h2 className="display-6 fw-bold text-uppercase">OFERTAS EXCLUSIVAS</h2>
        <p className="text-secondary fs-5">
          Estilo de primera al mejor precio. ¡No te quedes sin el tuyo!
        </p>
      </div>

      <ProductList order="asc" limit="6" />
    </div>
  );
};

export default Ofertas;
