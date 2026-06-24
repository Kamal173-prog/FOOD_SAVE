import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import Layout from "../layout/Layout";
import {
  Package,
  Truck,
  CheckCircle,
} from "lucide-react";

const NgoDashboard = () => {
  return (
    <Layout>
      <div className="bg-light min-vh-100 py-5">
        <Container>
          <h2 className="fw-bold mb-4">
            NGO Dashboard
          </h2>

          <Row className="gy-4">
            <Col md={4}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body>
                  <Package size={24} />
                  <h3 className="mt-2">42</h3>
                  <p>Available Donations</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body>
                  <Truck size={24} />
                  <h3 className="mt-2">8</h3>
                  <p>Claimed Donations</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body>
                  <CheckCircle size={24} />
                  <h3 className="mt-2">33</h3>
                  <p>Received Donations</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </Layout>
  );
};

export default NgoDashboard;