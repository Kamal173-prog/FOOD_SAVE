import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import Layout from "../layout/Layout";
import {
  Truck,
  Clock,
  CheckCircle,
} from "lucide-react";

const VolunteerDashboard = () => {
  return (
    <Layout>
      <div className="bg-light min-vh-100 py-5">
        <Container>
          <h2 className="fw-bold mb-4">
            Volunteer Dashboard
          </h2>

          <Row className="gy-4">
            <Col md={4}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body>
                  <Truck size={24} />
                  <h3 className="mt-2">12</h3>
                  <p>Assigned Pickups</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body>
                  <Clock size={24} />
                  <h3 className="mt-2">4</h3>
                  <p>In Transit</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow-sm border-0 rounded-4">
                <Card.Body>
                  <CheckCircle size={24} />
                  <h3 className="mt-2">25</h3>
                  <p>Completed</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </Layout>
  );
};

export default VolunteerDashboard;