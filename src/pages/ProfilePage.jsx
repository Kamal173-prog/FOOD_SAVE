import React, {
  useEffect,
  useState,
} from "react";

import {
  Container,
  Card,
  Row,
  Col,
  Spinner,
  Alert,
  Badge,
} from "react-bootstrap";

import Layout from "../components/layout/Layout";
import userService from "../services/userService";

const ProfilePage = () => {
  const [profile, setProfile] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    if (user?.id) {
      loadProfile();
    }
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);

      const data =
        await userService.getUserById(
          user.id
        );

      setProfile(data);
    } catch (err) {
      console.error(err);

      setError(
        "Failed to load profile."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="bg-light min-vh-100 py-5">
        <Container>
          <h2 className="fw-bold mb-4">
            My Profile
          </h2>

          {loading && (
            <div className="text-center">
              <Spinner animation="border" />
            </div>
          )}

          {error && (
            <Alert variant="danger">
              {error}
            </Alert>
          )}

          {profile && (
            <Card className="border-0 shadow-sm rounded-4">
              <Card.Body className="p-4">
                <Row>
                  <Col md={4}>
                    <div className="text-center">

                      <div
                        className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                        style={{
                          width: "100px",
                          height: "100px",
                          fontSize: "36px",
                          fontWeight: "bold",
                        }}
                      >
                        {profile.fullName
                          ?.charAt(0)
                          ?.toUpperCase()}
                      </div>

                      <h4>
                        {profile.fullName}
                      </h4>

                      <Badge bg="primary">
                        {profile.role}
                      </Badge>

                    </div>
                  </Col>

                  <Col md={8}>
                    <Row className="gy-3">

                      <Col md={6}>
                        <strong>Email</strong>
                        <p className="mb-0">
                          {profile.email}
                        </p>
                      </Col>

                      <Col md={6}>
                        <strong>Phone</strong>
                        <p className="mb-0">
                          {profile.phoneNumber}
                        </p>
                      </Col>

                      <Col md={12}>
                        <strong>
                          Address
                        </strong>
                        <p className="mb-0">
                          {profile.address}
                        </p>
                      </Col>

                      <Col md={12}>
                        <strong>
                          Member Since
                        </strong>
                        <p className="mb-0">
                          {profile.createdAt
                            ? new Date(
                                profile.createdAt
                              ).toLocaleDateString()
                            : "N/A"}
                        </p>
                      </Col>

                    </Row>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          )}
        </Container>
      </div>
    </Layout>
  );
};

export default ProfilePage;