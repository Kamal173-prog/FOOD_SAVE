import React, {
  useEffect,
  useState,
} from "react";

import {
  Container,
  Card,
  Spinner,
  Alert,
  Button,
  Badge,
} from "react-bootstrap";

import Layout from "../components/layout/Layout";

import notificationService
  from "../services/notificationService";

const NotificationsPage = () => {

  const [notifications, setNotifications] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {

      const data =
        await notificationService
          .getUserNotifications(
            user.id
          );

      setNotifications(data);

    } catch (err) {

      setError(
        "Failed to load notifications"
      );

    } finally {

      setLoading(false);

    }
  };

  const handleMarkRead = async (
    notificationId
  ) => {

    try {

      await notificationService
        .markAsRead(notificationId);

      setNotifications(prev =>
        prev.map(notification =>
          notification.id ===
          notificationId
            ? {
                ...notification,
                read: true,
              }
            : notification
        )
      );

    } catch (err) {

      console.error(err);

    }
  };

  return (
    <Layout>
      <div className="bg-light min-vh-100 py-5">

        <Container>

          <h2 className="fw-bold mb-4">
            Notifications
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

          {!loading &&
            notifications.length === 0 && (
              <Alert variant="info">
                No notifications available.
              </Alert>
            )}

          {notifications.map(
            notification => (
              <Card
                key={notification.id}
                className="mb-3 shadow-sm border-0"
              >
                <Card.Body>

                  <div className="d-flex justify-content-between align-items-start">

                    <div>

                      <p className="mb-2">
                        {
                          notification.message
                        }
                      </p>

                      <small className="text-muted">
                        {new Date(
                          notification.createdAt
                        ).toLocaleString()}
                      </small>

                    </div>

                    <div>

                      {notification.read ? (
                        <Badge bg="success">
                          Read
                        </Badge>
                      ) : (
                        <>
                          <Badge bg="warning">
                            Unread
                          </Badge>

                          <div className="mt-2">

                            <Button
                              size="sm"
                              onClick={() =>
                                handleMarkRead(
                                  notification.id
                                )
                              }
                            >
                              Mark Read
                            </Button>

                          </div>
                        </>
                      )}

                    </div>

                  </div>

                </Card.Body>
              </Card>
            )
          )}

        </Container>

      </div>
    </Layout>
  );
};

export default NotificationsPage;