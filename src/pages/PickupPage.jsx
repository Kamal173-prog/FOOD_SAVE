import React, {
  useEffect,
  useState,
} from "react";

import {
  Container,
  Card,
  Table,
  Spinner,
  Alert,
  Button,
  Badge,
} from "react-bootstrap";

import Layout from "../components/layout/Layout";

import pickupService from "../services/pickupService";

const PickupPage = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [pickups, setPickups] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (user?.id) {
      loadPickups();
    }
  }, []);

  const loadPickups = async () => {
    try {
      setLoading(true);

      const data =
        await pickupService.getVolunteerPickups(
          user.id
        );

      setPickups(data);
    } catch (err) {
      console.error(err);

      setError(
        "Failed to load pickups."
      );
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (
    pickupId,
    status
  ) => {
    try {
      await pickupService.updatePickupStatus(
        pickupId,
        status
      );

      loadPickups();
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Failed to update status."
      );
    }
  };

  const getBadgeVariant = (
    status
  ) => {
    switch (status) {
      case "ASSIGNED":
        return "warning";

      case "IN_TRANSIT":
        return "primary";

      case "COMPLETED":
        return "success";

      case "CANCELLED":
        return "danger";

      default:
        return "secondary";
    }
  };

  return (
    <Layout>
      <div className="bg-light min-vh-100 py-5">
        <Container>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold">
                My Pickups
              </h2>

              <p className="text-muted">
                Track and manage your pickup requests
              </p>
            </div>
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
            <Card className="shadow-sm border-0 rounded-4">
              <Card.Body>

                {pickups.length === 0 ? (
                  <Alert variant="info">
                    No pickups found.
                  </Alert>
                ) : (
                  <Table
                    responsive
                    hover
                    className="align-middle"
                  >
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Food Item</th>
                        <th>Pickup Address</th>
                        <th>Volunteer</th>
                        <th>Status</th>
                        <th>Created</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>

                      {pickups.map(
                        (pickup) => (
                          <tr
                            key={
                              pickup.id
                            }
                          >
                            <td>
                              {
                                pickup.id
                              }
                            </td>

                            <td>
                              {
                                pickup.foodItems
                              }
                            </td>

                            <td>
                              {
                                pickup.pickupAddress
                              }
                            </td>

                            <td>
                              {
                                pickup.volunteerName
                              }
                            </td>

                            <td>
                              <Badge
                                bg={getBadgeVariant(
                                  pickup.status
                                )}
                              >
                                {
                                  pickup.status
                                }
                              </Badge>
                            </td>

                            <td>
                              {new Date(
                                pickup.createdAt
                              ).toLocaleString()}
                            </td>

                            <td>

                              {pickup.status ===
                                "ASSIGNED" && (
                                <Button
                                  size="sm"
                                  variant="primary"
                                  onClick={() =>
                                    updateStatus(
                                      pickup.id,
                                      "IN_TRANSIT"
                                    )
                                  }
                                >
                                  Start Pickup
                                </Button>
                              )}

                              {pickup.status ===
                                "IN_TRANSIT" && (
                                <Button
                                  size="sm"
                                  variant="success"
                                  onClick={() =>
                                    updateStatus(
                                      pickup.id,
                                      "COMPLETED"
                                    )
                                  }
                                >
                                  Mark Complete
                                </Button>
                              )}

                              {pickup.status ===
                                "COMPLETED" && (
                                <Badge bg="success">
                                  Completed
                                </Badge>
                              )}

                            </td>
                          </tr>
                        )
                      )}

                    </tbody>
                  </Table>
                )}

              </Card.Body>
            </Card>
          )}

        </Container>
      </div>
    </Layout>
  );
};

export default PickupPage;