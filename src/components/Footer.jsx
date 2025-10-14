import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import 'font-awesome/css/font-awesome.min.css'; 

const Footer = () => {
  return (
    <footer className="bg-success text-white text-center py-4 mt-4">
      <Container>
        <Row>
          <Col md={12}>
            <p className="mb-0">Curso de React - Talento Tech 2025</p>
            <p className="mb-0">Alumno Jorge De Gaetano</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;