import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Utensils, Users, TrendingUp, ArrowRight } from 'lucide-react';
import Layout from '../components/layout/Layout';

const HomePage = () => {
  return (
    <Layout>
      <section className="hero-section">

  <video
    autoPlay
    muted
    loop
    playsInline
    className="hero-video"
  >
    <source
      src="/video/foodsave-hero.mp4"
      type="video/mp4"
    />
  </video>

  <div className="hero-overlay"></div>

  <div className="hero-content">
    <div className="hero-text">

      <h1>
        Share Food.
        <br />
        <span className="highlight">
          Spread Hope.
        </span>
      </h1>

      <p>
        Join our mission to reduce food waste and help those in need.
        Whether you have surplus food to donate or are looking for a meal,
        FoodSave connects our community.
      </p>

      <div className="hero-buttons">
        <Button as={Link} to="/donate" size="lg">
          Donate Food
        </Button>

        <Button
          as={Link}
          to="/donations"
          variant="light"
          size="lg"
        >
          Find Food
        </Button>
      </div>

    </div>
  </div>

</section>

      {/* Stats Section */}
      <section className="py-5 bg-white border-bottom">
        <Container>
          <Row className="text-center gy-4">
            <Col md={4}>
              <div className="p-4 rounded bg-primary-soft">
                <Utensils size={40} className="text-primary mb-3" />
                <h2 className="display-5 fw-bold text-dark mb-1">5,000+</h2>
                <p className="text-muted mb-0">Meals Rescued</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="p-4 rounded bg-primary-soft">
                <Users size={40} className="text-primary mb-3" />
                <h2 className="display-5 fw-bold text-dark mb-1">1,200+</h2>
                <p className="text-muted mb-0">Active Volunteers</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="p-4 rounded bg-primary-soft">
                <TrendingUp size={40} className="text-primary mb-3" />
                <h2 className="display-5 fw-bold text-dark mb-1">3,000+</h2>
                <p className="text-muted mb-0">Tons of CO2 Saved</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* How it works */}
      <section className="section-padding bg-light">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3">How FoodSave Works</h2>
            <p className="text-muted lead">A simple process to make a big impact in our community.</p>
          </div>
          <Row className="gy-4">
            <Col md={4}>
              <Card className="h-100 card-hover text-center p-4 border-0 shadow-sm">
                <Card.Body>
                  <div className="bg-primary-soft text-primary rounded-circle d-inline-flex p-4 mb-4">
                    <h3 className="m-0 fw-bold">1</h3>
                  </div>
                  <Card.Title className="fw-bold">List Surplus Food</Card.Title>
                  <Card.Text className="text-muted">
                    Restaurants, grocery stores, or individuals can easily list excess, quality food on our platform.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="h-100 card-hover text-center p-4 border-0 shadow-sm">
                <Card.Body>
                  <div className="bg-primary-soft text-primary rounded-circle d-inline-flex p-4 mb-4">
                    <h3 className="m-0 fw-bold">2</h3>
                  </div>
                  <Card.Title className="fw-bold">Match & Connect</Card.Title>
                  <Card.Text className="text-muted">
                    Local charities, shelters, and individuals in need are instantly notified of available donations nearby.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="h-100 card-hover text-center p-4 border-0 shadow-sm">
                <Card.Body>
                  <div className="bg-primary-soft text-primary rounded-circle d-inline-flex p-4 mb-4">
                    <h3 className="m-0 fw-bold">3</h3>
                  </div>
                  <Card.Title className="fw-bold">Pickup & Share</Card.Title>
                  <Card.Text className="text-muted">
                    Volunteers or recipients pick up the food, ensuring it goes to plates instead of landfills.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-primary text-white text-center">
        <Container className="py-4">
          <h2 className="fw-bold mb-4">Ready to make a difference?</h2>
          <p className="lead mb-4 opacity-75">Join thousands of others in the fight against food waste and hunger.</p>
          <Button as={Link} to="/register" variant="light" size="lg" className="rounded-pill px-5 fw-bold text-primary">
            Get Started Now <ArrowRight size={20} className="ms-2" />
          </Button>
        </Container>
      </section>
    </Layout>
  );
};

export default HomePage;
