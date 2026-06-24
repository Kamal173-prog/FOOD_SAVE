import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import Layout from "../layout/Layout";
import {
  Package,
  Clock,
  CheckCircle,
  Truck,
} from "lucide-react";

const DonorDashboard = () => {
  return (
    <Layout>
      <div className="bg-light min-vh-100 py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold">Donor Dashboard</h2>

            <Link to="/donate">
              <Button className="rounded-pill px-4">
                New Donation
              </Button>
            </Link>
          </div>

          <Row className="gy-4">
            <Col md={3}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body>
                  <Package size={24} />
                  <h3 className="mt-2">24</h3>
                  <p>Total Donations</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body>
                  <Clock size={24} />
                  <h3 className="mt-2">3</h3>
                  <p>Pending</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body>
                  <Truck size={24} />
                  <h3 className="mt-2">5</h3>
                  <p>Accepted</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body>
                  <CheckCircle size={24} />
                  <h3 className="mt-2">16</h3>
                  <p>Delivered</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </Layout>
  );
};

export default DonorDashboard;