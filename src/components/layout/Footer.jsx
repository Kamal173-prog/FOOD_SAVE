import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Heart, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5 mt-auto">
      <Container>
        <Row className="gy-4">
          <Col lg={4}>
            <h5 className="text-white fw-bold mb-3 d-flex align-items-center">
              <img src="/src/assets/images/logo.png" alt="Logo" style={{height: '30px', filter: 'brightness(0) invert(1)'}} className="me-2"/>
              FoodSave
            </h5>
            <p className="text-muted">
              Connecting surplus food with those who need it most. Together, we can end hunger and reduce food waste in our community.
            </p>
          </Col>
          <Col lg={2} md={4}>
            <h5 className="text-white mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-muted text-decoration-none hover-white">Home</Link></li>
              <li className="mb-2"><Link to="/donations" className="text-muted text-decoration-none hover-white">Available Food</Link></li>
              <li className="mb-2"><Link to="/donate" className="text-muted text-decoration-none hover-white">Donate Food</Link></li>
              <li className="mb-2"><Link to="/login" className="text-muted text-decoration-none hover-white">Login</Link></li>
            </ul>
          </Col>
          <Col lg={3} md={4}>
            <h5 className="text-white mb-3">Contact Us</h5>
            <ul className="list-unstyled text-muted">
              <li className="mb-2 d-flex align-items-center gap-2"><MapPin size={16}/> 123 Community Lane, City</li>
              <li className="mb-2 d-flex align-items-center gap-2"><Phone size={16}/> (555) 123-4567</li>
              <li className="mb-2 d-flex align-items-center gap-2"><Mail size={16}/> hello@foodsave.org</li>
            </ul>
          </Col>
          <Col lg={3} md={4}>
            <h5 className="text-white mb-3">Make an Impact</h5>
            <p className="text-muted small">Join our network of donors and volunteers to make a difference today.</p>
            <button className="btn btn-primary w-100 rounded-pill d-flex align-items-center justify-content-center gap-2">
              <Heart size={16} /> Become a Volunteer
            </button>
          </Col>
        </Row>
        <hr className="my-4 border-secondary" />
        <div className="text-center text-muted small">
          &copy; {new Date().getFullYear()} FoodSave. All rights reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
