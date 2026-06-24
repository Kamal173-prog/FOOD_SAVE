import React, {
  useEffect,
  useState,
} from "react";

import {
  Container,
  Navbar,
  Nav,
  Button,
  Badge,
} from "react-bootstrap";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { Bell } from "lucide-react";

import notificationService from "../../services/notificationService";

const Layout = ({ children }) => {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [unreadCount, setUnreadCount] =
    useState(0);

  useEffect(() => {
    if (user) {
      loadUnreadCount();
    }
  }, []);

  const loadUnreadCount = async () => {
    try {
      const notifications =
        await notificationService.getUserNotifications(
          user.id
        );

      const unread =
  notifications.filter(
    (n) => !n.read
  ).length;

      setUnreadCount(unread);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <Navbar
        bg="white"
        expand="lg"
        className="shadow-sm"
      >
        <Container>
          <Navbar.Brand
            as={Link}
            to="/"
            className="fw-bold text-primary"
          >
            FoodSave
          </Navbar.Brand>

          <Navbar.Toggle />

          <Navbar.Collapse>
            <Nav className="me-auto">
              <Nav.Link
                as={Link}
                to="/"
              >
                Home
              </Nav.Link>

              {user && (
                <>
                  <Nav.Link
                    as={Link}
                    to="/dashboard"
                  >
                    Dashboard
                  </Nav.Link>

                  <Nav.Link
                    as={Link}
                    to="/donations"
                  >
                    Donations
                  </Nav.Link>

                  {(user.role ===
                    "VOLUNTEER" ||
                    user.role === "NGO") && (
                    <Nav.Link
                      as={Link}
                      to="/pickups"
                    >
                      Pickups
                    </Nav.Link>
                  )}

                  {user.role ===
                    "DONOR" && (
                    <Nav.Link
                      as={Link}
                      to="/donate"
                    >
                      Donate Food
                    </Nav.Link>
                  )}

                  <Nav.Link
                    as={Link}
                    to="/notifications"
                  >
                    <div className="position-relative">
                      <Bell size={20} />

                      {unreadCount >
                        0 && (
                        <Badge
                          bg="danger"
                          pill
                          className="position-absolute top-0 start-100 translate-middle"
                        >
                          {unreadCount}
                        </Badge>
                      )}
                    </div>
                  </Nav.Link>
                </>
              )}

              {user?.role ===
                "ADMIN" && (
                <Nav.Link
                  as={Link}
                  to="/admin"
                >
                  Admin
                </Nav.Link>
              )}
            </Nav>

            {!user ? (
              <div className="d-flex gap-2">
                <Button
                  as={Link}
                  to="/login"
                  variant="outline-primary"
                >
                  Login
                </Button>

                <Button
                  as={Link}
                  to="/register"
                >
                  Register
                </Button>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-3">
                <div className="text-end">
                  <div className="fw-semibold">
                    {user.fullName}
                  </div>

                  <Badge bg="primary">
                    {user.role}
                  </Badge>
                </div>

                <Button
                  variant="danger"
                  size="sm"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </div>
            )}
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main>{children}</main>
    </>
  );
};

export default Layout;