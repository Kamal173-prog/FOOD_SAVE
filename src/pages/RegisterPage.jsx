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
import { Heart, Building2, Truck } from "lucide-react";
import Layout from "../components/layout/Layout";
import authService from "../services/authService";
import { useAuth } from "../store/AuthContext";

const ROLES = [
  {
    id: "DONOR",
    label: "Donor",
    description: "Restaurants, Hotels, Individuals",
    icon: <Heart size={24} />,
  },
  {
    id: "NGO",
    label: "NGO",
    description: "Food Banks & Charities",
    icon: <Building2 size={24} />,
  },
  {
    id: "VOLUNTEER",
    label: "Volunteer",
    description: "Pickup & Delivery Helpers",
    icon: <Truck size={24} />,
  },
];

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [selectedRole, setSelectedRole] = useState("DONOR");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    address: "",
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

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const user = await authService.register({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        phoneNumber: formData.phoneNumber,
        address: formData.address,
        role: selectedRole,
      });

      register(user);

      redirectByRole(user.role);
    } catch (err) {
      setError(
        typeof err === "string"
          ? err
          : "Registration failed. Please try again."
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
            <Col md={10} lg={8}>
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
                    Join FoodSave
                  </h3>

                  <p className="text-white-50 mb-0">
                    Create your account and start helping today
                  </p>
                </div>

                <Card.Body className="p-4 p-md-5">
                  {error && (
                    <Alert variant="danger">
                      {error}
                    </Alert>
                  )}

                  <Form onSubmit={handleSubmit}>
                    {/* Role Selection */}

                    <h6 className="fw-bold text-muted mb-3 text-uppercase">
                      Select Role
                    </h6>

                    <Row className="gy-3 mb-4">
                      {ROLES.map((role) => (
                        <Col md={4} key={role.id}>
                          <div
                            onClick={() =>
                              setSelectedRole(role.id)
                            }
                            className={`p-3 rounded-3 border text-center h-100 ${
                              selectedRole === role.id
                                ? "border-primary shadow-sm bg-light"
                                : "border-light"
                            }`}
                            style={{
                              cursor: "pointer",
                            }}
                          >
                            <div className="mb-2">
                              {role.icon}
                            </div>

                            <h6 className="fw-bold">
                              {role.label}
                            </h6>

                            <small className="text-muted">
                              {role.description}
                            </small>
                          </div>
                        </Col>
                      ))}
                    </Row>

                    {/* Full Name */}

                    <Form.Group className="mb-3">
                      <Form.Label>
                        Full Name
                      </Form.Label>

                      <Form.Control
                        type="text"
                        name="fullName"
                        placeholder="Enter full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="bg-light border-0 py-2"
                        required
                      />
                    </Form.Group>

                    {/* Email */}

                    <Form.Group className="mb-3">
                      <Form.Label>
                        Email Address
                      </Form.Label>

                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-light border-0 py-2"
                        required
                      />
                    </Form.Group>

                    {/* Phone */}

                    <Form.Group className="mb-3">
                      <Form.Label>
                        Phone Number
                      </Form.Label>

                      <Form.Control
                        type="text"
                        name="phoneNumber"
                        placeholder="Enter phone number"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        className="bg-light border-0 py-2"
                        required
                      />
                    </Form.Group>

                    {/* Address */}

                    <Form.Group className="mb-3">
                      <Form.Label>
                        Address
                      </Form.Label>

                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="address"
                        placeholder="Enter address"
                        value={formData.address}
                        onChange={handleChange}
                        className="bg-light border-0"
                        required
                      />
                    </Form.Group>

                    {/* Password */}

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>
                            Password
                          </Form.Label>

                          <Form.Control
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            className="bg-light border-0 py-2"
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>
                            Confirm Password
                          </Form.Label>

                          <Form.Control
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={
                              formData.confirmPassword
                            }
                            onChange={handleChange}
                            className="bg-light border-0 py-2"
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-100 rounded-pill fw-bold mt-3"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <Spinner
                            animation="border"
                            size="sm"
                            className="me-2"
                          />
                          Creating Account...
                        </>
                      ) : (
                        `Create ${selectedRole} Account`
                      )}
                    </Button>

                    <div className="text-center mt-4">
                      <span className="text-muted">
                        Already have an account?
                      </span>{" "}
                      <Link
                        to="/login"
                        className="fw-semibold text-decoration-none"
                      >
                        Sign In
                      </Link>
                    </div>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </Layout>
  );
};

export default RegisterPage;