import axios from "axios";

const API_BASE_URL = "http://localhost:9990/api/auth";

const authService = {
  // Register User
  register: async (userData) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/register`,
        userData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Registration failed"
      );
    }
  },

  // Login User
  login: async (credentials) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/login`,
        credentials,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error) {
      throw (
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Invalid email or password"
      );
    }
  },

  // Save user to localStorage
  saveUser: (user) => {
    localStorage.setItem("user", JSON.stringify(user));
  },

  // Get logged-in user
  getCurrentUser: () => {
    const user = localStorage.getItem("user");

    if (!user) return null;

    try {
      return JSON.parse(user);
    } catch {
      return null;
    }
  },

  // Check if logged in
  isAuthenticated: () => {
    return !!localStorage.getItem("user");
  },

  // Logout
  logout: () => {
    localStorage.removeItem("user");
  },
};

export default authService;