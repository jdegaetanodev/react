import React, { useEffect, useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';

const ProductList = ({ category = null, order = "asc", limit = 10 }) => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let url = `https://fakestoreapi.com/products`;

    if (category) {
      url = `https://fakestoreapi.com/products/category/${category}`;
    }

    /* Parametros de orden y cantidad de registros */

    const queryParams = [];

    // Añadir el orden (sort)
    if (order) {
      queryParams.push(`sort=${order}`);
    }

    // Añadir el límite
    if (limit) {
      queryParams.push(`limit=${limit}`);
    }

    if (queryParams.length > 0) {
      url = `${url}?${queryParams.join("&")}`;
    }

    /* /Parametros de orden y cantidad de registros */

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, [category]);

  const handleAgregarAlCarrito = (product) => {
    alert(`Producto ${product.title} agregado al carrito`);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Row>
      {products.map((product) => (
        <Col md={4} key={product.id} className="mb-4">
          <ProductCard
            product={product}
            agregarAlCarrito={handleAgregarAlCarrito}
          />
        </Col>
      ))}
    </Row>
  );
};

export default ProductList;