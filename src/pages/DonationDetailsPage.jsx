import React, {
  useEffect,
  useState,
} from "react";

import {
  Container,
  Card,
  Button,
  Spinner,
  Alert,
  Badge,
} from "react-bootstrap";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import Layout from "../components/layout/Layout";

import donationService from "../services/donationService";

import pickupService from "../services/pickupService";

const DonationDetailsPage = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [donation, setDonation] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadDonation();
  }, [id]);

  const loadDonation = async () => {
  try {
    const data =
      await donationService.getDonationById(id);

    console.log("Donation Data:", data);

    setDonation(data);
  } catch (err) {

    console.error("Donation Error:", err);

    setError(
      err.response?.data?.message ||
      err.message ||
      "Failed to load donation."
    );

  } finally {
    setLoading(false);
  }
};

  const handleClaim = async () => {
    try {
      await pickupService.claimDonation({
        donationId: donation.id,
        volunteerId: user.id,
      });

      alert(
        "Donation claimed successfully!"
      );

      navigate("/pickups");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to claim donation"
      );
    }
  };

  return (
    <Layout>
      <div className="bg-light min-vh-100 py-5">
        <Container>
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

          {donation && (
            <Card className="shadow border-0 rounded-4">
              <Card.Body className="p-4">
                <h2 className="fw-bold mb-3">
                  {donation.foodItems}
                </h2>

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
                    Pickup Address:
                  </strong>{" "}
                  {
                    donation.pickupAddress
                  }
                </p>

                <p>
  <strong>Latitude:</strong>{" "}
  {donation.latitude}
</p>

<p>
  <strong>Longitude:</strong>{" "}
  {donation.longitude}
</p>

                <p>
                  <strong>
                    Status:
                  </strong>{" "}
                  <Badge bg="primary">
                    {donation.status}
                  </Badge>
                </p>

                {donation.latitude &&
 donation.longitude && (
  <a
    href={`https://www.google.com/maps?q=${donation.latitude},${donation.longitude}`}
    target="_blank"
    rel="noreferrer"
  >
    <Button variant="success">
      Open in Google Maps
    </Button>
  </a>
)}

                {(user?.role ===
                  "VOLUNTEER" ||
                  user?.role === "NGO") &&
                  donation.status ===
                    "PENDING" && (
                    <Button
                      onClick={
                        handleClaim
                      }
                    >
                      Claim Donation
                    </Button>
                  )}
              </Card.Body>
            </Card>
          )}
        </Container>
      </div>
    </Layout>
  );
};

export default DonationDetailsPage;