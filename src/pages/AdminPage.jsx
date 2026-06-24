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
  Spinner,
  Alert,
  Badge,
} from "react-bootstrap";

import Layout from "../components/layout/Layout";

import adminService
  from "../services/adminService";

const AdminPage = () => {

  const [stats, setStats] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {

    try {

      const data =
        await adminService
          .getDashboardStats();

      setStats(data);

    } catch (err) {

      setError(
        "Failed to load admin data"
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
            Admin Dashboard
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

          {stats && (
            <>

              <Row className="mb-4">

                <Col md={6}>
                  <Card className="shadow-sm border-0">
                    <Card.Body>
                      <h6>Total Users</h6>
                      <h2>
                        {stats.totalUsers}
                      </h2>
                    </Card.Body>
                  </Card>
                </Col>

                <Col md={6}>
                  <Card className="shadow-sm border-0">
                    <Card.Body>
                      <h6>
                        Total Donations
                      </h6>
                      <h2>
                        {
                          stats.totalDonations
                        }
                      </h2>
                    </Card.Body>
                  </Card>
                </Col>

              </Row>

              <Card className="shadow-sm border-0">

                <Card.Header>
                  Users
                </Card.Header>

                <Card.Body>

                  <Table hover>

                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                      </tr>
                    </thead>

                    <tbody>

                      {stats.users?.map(
                        user => (
                          <tr
                            key={user.id}
                          >
                            <td>
                              {user.id}
                            </td>

                            <td>
                              {
                                user.fullName
                              }
                            </td>

                            <td>
                              {user.email}
                            </td>

                            <td>
                              <Badge bg="primary">
                                {user.role}
                              </Badge>
                            </td>
                          </tr>
                        )
                      )}

                    </tbody>

                  </Table>

                </Card.Body>

              </Card>

            </>
          )}

        </Container>

      </div>
    </Layout>
  );
};

export default AdminPage;