import React from "react";
import ProductList from "./ProductList";

const Mujeres = () => {
  return (
    <div className="container">
      <div className="text-center my-5">
        <h2 className="display-6 fw-bold text-uppercase">
          MODA FEMENINA DE CALLE
        </h2>
        <p className="text-secondary fs-5">
          Diseños versátiles y cómodos, con el toque audaz que define el estilo.
        </p>
      </div>

      <ProductList category="women's clothing" />
    </div>
  );
};

export default Mujeres;
