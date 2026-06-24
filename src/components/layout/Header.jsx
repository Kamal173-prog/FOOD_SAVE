import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Bell } from "lucide-react";

const Header = () => {
  const location = useLocation();

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm sticky-top py-3">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center fw-bold text-primary">
          <img src="/src/assets/images/logo.png" alt="FoodSave Logo" />
          FoodSave
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link as={Link} to="/" className={location.pathname === '/' ? 'active fw-semibold' : ''}>Home</Nav.Link>
            <Nav.Link as={Link} to="/donations" className={location.pathname === '/donations' ? 'active fw-semibold' : ''}>Available Food</Nav.Link>
            <Nav.Link as={Link} to="/about">About Us</Nav.Link>
            <Nav.Link as={Link} to="/notifications"><Bell size={20} /></Nav.Link>
          </Nav>
          <Nav>
            <Button variant="outline-primary" as={Link} to="/login" className="me-2 rounded-pill px-4">
              Login
            </Button>
            <Button variant="primary" as={Link} to="/donate" className="rounded-pill px-4 d-flex align-items-center gap-2">
              <Heart size={18} /> Donate Now
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
