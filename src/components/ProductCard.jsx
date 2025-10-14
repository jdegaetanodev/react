import React from "react";
import { Button, Card } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons"; 



const ProductCard = ({ product, agregarAlCarrito }) => {
  return (
    // Armo la cards
    <Card className="h-100 d-flex flex-column">
      <Card.Img
        variant="top"
        src={product.image}
        alt={product.title}
        className="card-img-top img-fluid"
        style={{ height: "200px", objectFit: "cover" }}
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>
          <strong>${product.price}</strong>
        </Card.Text>

        <Card.Text className="flex-grow-1">
          {product.description.slice(0, 100)}...
        </Card.Text>

        <div className="d-flex justify-content-end mt-2">
          <Button
            variant="success"
            onClick={() => agregarAlCarrito(product)}
            className="w-75"
          >
            <span className="d-flex align-items-center justify-content-between">
              Sumar al Carrito
              <span className="ms-3 border-start border-light border-opacity-50 ps-3">
                <FontAwesomeIcon icon={faShoppingCart} size="lg" />
              </span>
            </span>
          </Button>
        </div>


      </Card.Body>
    </Card>
  );
};

export default ProductCard;
