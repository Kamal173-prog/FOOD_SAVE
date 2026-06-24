import React, { useState } from "react";
import {
  Container,
  Card,
  Form,
  Button,
  Alert,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import donationService from "../services/donationService";

const CreateDonationPage = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [formData, setFormData] = useState({
  foodItems: "",
  quantity: "",
  expiryTime: "",
  pickupAddress: "",
  imageUrl: "",
  latitude: "",
  longitude: "",
});

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getCurrentLocation = () => {
  navigator.geolocation.getCurrentPosition(
    (position) => {

      setFormData((prev) => ({
        ...prev,
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      }));

      alert("Location captured successfully!");

    },
    (error) => {
      console.error(error);
      alert("Unable to fetch location");
    }
  );
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const payload = {
  donorId: user.id,
  foodItems: formData.foodItems,
  quantity: Number(formData.quantity),
  expiryTime: formData.expiryTime,
  pickupAddress: formData.pickupAddress,
  imageUrl: formData.imageUrl,

  latitude: Number(formData.latitude),
  longitude: Number(formData.longitude),
};

      await donationService.createDonation(payload);

      setSuccess("Donation created successfully!");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to create donation"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="bg-light min-vh-100 py-5">
        <Container style={{ maxWidth: "700px" }}>
          <Card className="shadow border-0 rounded-4">
            <Card.Body className="p-4">
              <h2 className="fw-bold mb-4">
                Create Donation
              </h2>

              {error && (
                <Alert variant="danger">
                  {error}
                </Alert>
              )}

              {success && (
                <Alert variant="success">
                  {success}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Food Items
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="foodItems"
                    value={formData.foodItems}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    Quantity
                  </Form.Label>
                  <Form.Control
                    type="number"
                    name="quantity"
                    min="1"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    Expiry Time
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="expiryTime"
                    placeholder="Ex: 6 Hours"
                    value={formData.expiryTime}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    Pickup Address
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="pickupAddress"
                    value={formData.pickupAddress}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
  <Form.Label>
    Latitude
  </Form.Label>

  <Form.Control
  type="number"
  step="any"
  name="latitude"
  value={formData.latitude}
  readOnly
/>
</Form.Group>


<Form.Group className="mb-3">
  <Form.Label>
    Longitude
  </Form.Label>

  <Form.Control
  type="number"
  step="any"
  name="longitude"
  value={formData.longitude}
  readOnly
/>
</Form.Group>

<Button
  type="button"
  variant="secondary"
  className="mb-3"
  onClick={getCurrentLocation}
>
  Use My Current Location
</Button>

                <Form.Group className="mb-4">
                  <Form.Label>
                    Image URL
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Button
                  type="submit"
                  className="w-100"
                  disabled={loading}
                >
                  {loading
                    ? "Creating..."
                    : "Create Donation"}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Container>
      </div>
    </Layout>
  );
};

export default CreateDonationPage;