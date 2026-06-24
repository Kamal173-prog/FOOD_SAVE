import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import authService from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage when app starts
  useEffect(() => {
    const storedUser = authService.getCurrentUser();

    if (storedUser) {
      setUser(storedUser);
    }

    setLoading(false);
  }, []);

  // Login
  const login = (userData) => {
    authService.saveUser(userData);
    setUser(userData);
  };

  // Logout
  const logout = () => {
    authService.logout();
    setUser(null);
  };

  // Register (same as login because backend returns UserResponse)
  const register = (userData) => {
    authService.saveUser(userData);
    setUser(userData);
  };

  const value = {
    user,
    loading,
    login,
    logout,
    register,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};

export default AuthContext;