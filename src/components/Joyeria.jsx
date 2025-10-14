import React from "react";
import ProductList from "./ProductList";

const Joyeria = () => {
  return (
    <div className="container">
      <div className="text-center my-5">
        <h2 className="display-6 fw-bold text-uppercase">
          ACCESORIOS Y JOYERÍA
        </h2>
        <p className="text-secondary fs-5">
          El complemento perfecto para elevar tu outfit urbano. Pequeños grandes
          detalles.
        </p>
      </div>

      <ProductList category="jewelery" />
    </div>
  );
};

export default Joyeria;
