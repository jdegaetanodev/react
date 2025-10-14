import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart,faCircleUser } from '@fortawesome/free-solid-svg-icons';


const Header = () => {
  return (
    <Navbar bg="success" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img
            src="/logo.png"
            alt="Logo"
            className="d-inline-block align-top me-2"
          />
        </Navbar.Brand>

        <Nav className="ms-auto align-items-center">

          <Nav.Link as={Link} to="/" className="me-3">
            Inicio
          </Nav.Link>

          <Nav.Link as={Link} to="/ofertas" className="me-3">
            Ofertas
          </Nav.Link>

          <Nav.Link as={Link} to="/hombres" className="me-3">
            Hombres
          </Nav.Link>

          <Nav.Link as={Link} to="/mujeres" className="me-3">
            Mujeres
          </Nav.Link>

          <Nav.Link as={Link} to="/joyeria" className="me-3">
            Joyería
          </Nav.Link>

          <div className="d-flex align-items-center">

            <Link to="/admin" className="text-white me-3">
              <FontAwesomeIcon icon={faCircleUser} size="xl" />
            </Link>

            <Link to="/carrito" className="text-white">
              <FontAwesomeIcon icon={faShoppingCart} size="xl" />
            </Link>

          </div>
          
        </Nav>

      </Container>
    </Navbar>
  );
};

export default Header;