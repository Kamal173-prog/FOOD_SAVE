import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  Spinner,
} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import authService from "../services/authService";
import { useAuth } from "../store/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const redirectByRole = (role) => {
    switch (role) {
      case "ADMIN":
        navigate("/admin");
        break;

      case "DONOR":
      case "NGO":
      case "VOLUNTEER":
        navigate("/dashboard");
        break;

      default:
        navigate("/");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const user = await authService.login({
        email: formData.email,
        password: formData.password,
      });

      login(user);

      redirectByRole(user.role);
    } catch (err) {
      setError(
        typeof err === "string"
          ? err
          : "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="bg-light min-vh-100 d-flex align-items-center py-5">
        <Container>
          <Row className="justify-content-center">
            <Col md={8} lg={6}>
              <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                <div className="bg-primary text-center p-4">
                  <Link to="/">
                    <img
                      src="/src/assets/images/logo.png"
                      alt="FoodSave"
                      style={{
                        height: "50px",
                        filter: "brightness(0) invert(1)",
                      }}
                      className="mb-3"
                    />
                  </Link>

                  <h3 className="text-white fw-bold mb-1">
                    Welcome Back
                  </h3>

                  <p className="text-white-50 mb-0">
                    Sign in to your FoodSave account
                  </p>
                </div>

                <Card.Body className="p-4 p-md-5">
                  {error && (
                    <Alert variant="danger">
                      {error}
                    </Alert>
                  )}

                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-semibold">
                        Email Address
                      </Form.Label>

                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        className="bg-light border-0 py-2"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label className="fw-semibold">
                        Password
                      </Form.Label>

                      <Form.Control
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        className="bg-light border-0 py-2"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Button
                      variant="primary"
                      type="submit"
                      size="lg"
                      className="w-100 rounded-pill fw-bold"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <Spinner
                            size="sm"
                            animation="border"
                            className="me-2"
                          />
                          Signing In...
                        </>
                      ) : (
                        "Sign In"
                      )}
                    </Button>
                  </Form>

                  <div className="text-center mt-4">
                    <span className="text-muted">
                      Don't have an account?
                    </span>{" "}
                    <Link
                      to="/register"
                      className="fw-semibold text-decoration-none"
                    >
                      Sign Up
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </Layout>
  );
};

export default LoginPage;