import React, {
  useEffect,
  useState,
} from "react";

import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Button,
  Badge,
  Spinner,
  Alert,
} from "react-bootstrap";

import { useNavigate } from "react-router-dom";

import Layout from "../components/layout/Layout";

import donationService from "../services/donationService";
import pickupService from "../services/pickupService";

const DashboardPage = () => {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [donations, setDonations] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (user.role === "ADMIN") {
      navigate("/admin");
      return;
    }

    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      if (user.role === "DONOR") {
        const data =
          await donationService.getDonationsByDonor(
            user.id
          );

        setDonations(data);
      } else {
        const data =
          await donationService.getAllDonations();

        setDonations(data);
      }
    } catch (err) {
      console.error(err);

      setError(
        "Failed to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  const claimDonation = async (
    donationId
  ) => {
    try {
      await pickupService.claimDonation({
        donationId,
        volunteerId: user.id,
      });

      alert(
        "Donation claimed successfully!"
      );

      loadData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to claim donation."
      );
    }
  };

  const totalDonations =
    donations.length;

  const pendingDonations =
    donations.filter(
      (d) => d.status === "PENDING"
    ).length;

  const acceptedDonations =
    donations.filter(
      (d) => d.status === "ACCEPTED"
    ).length;

  const deliveredDonations =
    donations.filter(
      (d) => d.status === "DELIVERED"
    ).length;

  return (
    <Layout>
      <div className="bg-light min-vh-100 py-5">
        <Container>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold">
                Dashboard
              </h2>

              <p className="text-muted">
                Welcome back,
                {" "}
                {user.fullName}
              </p>
            </div>

            {user.role === "DONOR" && (
              <Button
                onClick={() =>
                  navigate("/donate")
                }
              >
                New Donation
              </Button>
            )}
          </div>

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

          {!loading && (

            <>
              <Row className="mb-4">

                <Col md={3}>
                  <Card className="shadow-sm border-0">
                    <Card.Body>
                      <h6>
                        Total Donations
                      </h6>

                      <h2>
                        {totalDonations}
                      </h2>
                    </Card.Body>
                  </Card>
                </Col>

                <Col md={3}>
                  <Card className="shadow-sm border-0">
                    <Card.Body>
                      <h6>Pending</h6>

                      <h2>
                        {pendingDonations}
                      </h2>
                    </Card.Body>
                  </Card>
                </Col>

                <Col md={3}>
                  <Card className="shadow-sm border-0">
                    <Card.Body>
                      <h6>Accepted</h6>

                      <h2>
                        {acceptedDonations}
                      </h2>
                    </Card.Body>
                  </Card>
                </Col>

                <Col md={3}>
                  <Card className="shadow-sm border-0">
                    <Card.Body>
                      <h6>Delivered</h6>

                      <h2>
                        {deliveredDonations}
                      </h2>
                    </Card.Body>
                  </Card>
                </Col>

              </Row>

              <Card className="shadow-sm border-0">
                <Card.Header>
                  <h5 className="mb-0">

                    {user.role === "DONOR"
                      ? "My Donations"
                      : "Available Donations"}

                  </h5>
                </Card.Header>

                <Card.Body>

                  {donations.length === 0 ? (
                    <Alert variant="info">
                      No donations found.
                    </Alert>
                  ) : (

                    <Table responsive hover>
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Food</th>
                          <th>Quantity</th>
                          <th>Address</th>
                          <th>Status</th>

                          {(user.role ===
                            "VOLUNTEER" ||
                            user.role ===
                              "NGO") && (
                            <th>Action</th>
                          )}
                        </tr>
                      </thead>

                      <tbody>

                        {donations.map(
                          (donation) => (
                            <tr
                              key={
                                donation.id
                              }
                            >
                              <td>
                                {
                                  donation.id
                                }
                              </td>

                              <td>
                                {
                                  donation.foodItems
                                }
                              </td>

                              <td>
                                {
                                  donation.quantity
                                }
                              </td>

                              <td>
                                {
                                  donation.pickupAddress
                                }
                              </td>

                              <td>
                                <Badge
                                  bg={
                                    donation.status ===
                                    "PENDING"
                                      ? "warning"
                                      : donation.status ===
                                        "ACCEPTED"
                                      ? "primary"
                                      : donation.status ===
                                        "DELIVERED"
                                      ? "success"
                                      : "secondary"
                                  }
                                >
                                  {
                                    donation.status
                                  }
                                </Badge>
                              </td>

                              {(user.role ===
                                "VOLUNTEER" ||
                                user.role ===
                                  "NGO") && (
                                <td>

                                  {donation.status ===
                                  "PENDING" ? (
                                    <Button
                                      size="sm"
                                      onClick={() =>
                                        claimDonation(
                                          donation.id
                                        )
                                      }
                                    >
                                      Claim
                                    </Button>
                                  ) : (
                                    <Badge bg="secondary">
                                      Unavailable
                                    </Badge>
                                  )}

                                </td>
                              )}
                            </tr>
                          )
                        )}

                      </tbody>
                    </Table>

                  )}
                </Card.Body>
              </Card>
            </>
          )}
        </Container>
      </div>
    </Layout>
  );
};

export default DashboardPage;