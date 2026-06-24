import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Button,
  Spinner,
  Alert,
} from "react-bootstrap";

import { Link } from "react-router-dom";

import Layout from "../components/layout/Layout";
import donationService from "../services/donationService";
import DonationMap from "../components/DonationMap";

const DonationPage = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      setLoading(true);

      let data;

      if (user?.role === "DONOR") {
        data =
          await donationService.getDonationsByDonor(
            user.id
          );
      } else {
        data =
          await donationService.getAllDonations();
      }

      setDonations(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "PENDING":
        return "warning";

      case "ACCEPTED":
        return "info";

      case "PICKED":
        return "primary";

      case "DELIVERED":
        return "success";

      default:
        return "secondary";
    }
  };

  return (
    <Layout>
      <div className="bg-light min-vh-100 py-5">
        <Container>
          <DonationMap
  donations={donations.filter(
    (d) =>
      d.latitude &&
      d.longitude
  )}
/>

<hr className="my-4" />

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold">
              Donations
            </h2>

            {user?.role === "DONOR" && (
              <Link to="/donate">
                <Button>
                  Create Donation
                </Button>
              </Link>
            )}
          </div>

          {loading ? (
            <div className="text-center">
              <Spinner animation="border" />
            </div>
          ) : donations.length === 0 ? (
            <Alert variant="info">
              No donations found.
            </Alert>
          ) : (
            <Row className="gy-4">

              {donations.map(
                (donation) => (
                  <Col
                    md={6}
                    lg={4}
                    key={donation.id}
                  >
                    <Card className="h-100 shadow-sm border-0 rounded-4">

                      {donation.imageUrl && (
                        <Card.Img
                          variant="top"
                          src={donation.imageUrl}
                          style={{
                            height: "220px",
                            objectFit: "cover",
                          }}
                        />
                      )}

                      <Card.Body>

                        <div className="d-flex justify-content-between align-items-start">
                          <h5 className="fw-bold">
                            {donation.foodItems}
                          </h5>

                          <Badge
                            bg={getStatusBadge(
                              donation.status
                            )}
                          >
                            {donation.status}
                          </Badge>
                        </div>

                        <hr />

                        <p>
                          <strong>
                            Donor:
                          </strong>{" "}
                          {donation.donorName}
                        </p>

                        <p>
                          <strong>
                            Quantity:
                          </strong>{" "}
                          {donation.quantity}
                        </p>

                        <p>
                          <strong>
                            Expiry:
                          </strong>{" "}
                          {donation.expiryTime}
                        </p>

                        <p>
                          <strong>
                            Address:
                          </strong>{" "}
                          {donation.pickupAddress}
                        </p>

                        <Link
                          to={`/donations/${donation.id}`}
                        >
                          <Button
                            variant="outline-primary"
                            className="w-100"
                          >
                            View Details
                          </Button>
                        </Link>

                      </Card.Body>
                    </Card>
                  </Col>
                )
              )}

            </Row>
          )}

        </Container>
      </div>
    </Layout>
  );
};

export default DonationPage;