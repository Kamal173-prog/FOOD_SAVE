import React from "react";
import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import DashboardPage from "../pages/DashboardPage";
import DonationPage from "../pages/DonationPage";
import CreateDonationPage from "../pages/CreateDonationPage";
import DonationDetailsPage from "../pages/DonationDetailsPage";
import PickupPage from "../pages/PickupPage";
import NotificationsPage from "../pages/NotificationsPage";
import ProfilePage from "../pages/ProfilePage";
import AdminPage from "../pages/AdminPage";

import ProtectedRoute from "../components/auth/ProtectedRoute";
import RoleProtectedRoute from "../components/auth/RoleProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public Routes */}

      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Dashboard */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      {/* Donations */}

      <Route
        path="/donations"
        element={
          <ProtectedRoute>
            <DonationPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/donations/:id"
        element={
          <ProtectedRoute>
            <DonationDetailsPage />
          </ProtectedRoute>
        }
      />

      {/* DONOR ONLY */}

      <Route
        path="/donate"
        element={
          <RoleProtectedRoute
            allowedRoles={["DONOR"]}
          >
            <CreateDonationPage />
          </RoleProtectedRoute>
        }
      />

      {/* VOLUNTEER + NGO */}

      <Route
        path="/pickups"
        element={
          <RoleProtectedRoute
            allowedRoles={[
              "VOLUNTEER",
              "NGO",
            ]}
          >
            <PickupPage />
          </RoleProtectedRoute>
        }
      />

      {/* ALL LOGGED-IN USERS */}

      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <NotificationsPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />

      {/* ADMIN */}

      <Route
        path="/admin"
        element={
          <RoleProtectedRoute
            allowedRoles={["ADMIN"]}
          >
            <AdminPage />
          </RoleProtectedRoute>
        }
      />

      {/* 404 */}

      <Route
        path="*"
        element={
          <div className="p-5 text-center">
            <h1>404 Not Found</h1>
          </div>
        }
      />

    </Routes>
  );
};

export default AppRoutes;