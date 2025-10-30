import { useState, useEffect } from "react";
import { authAPI } from "../api/authApi";
import type { User, LoginFormData } from "../types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  // Check if user is logged in on app start
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("authToken");
      const userData = localStorage.getItem("userData");

      if (token && userData) {
        try {
          const user = JSON.parse(userData);
          setAuthState({
            user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          // Invalid stored data, clear it
          localStorage.removeItem("authToken");
          localStorage.removeItem("userData");
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      } else {
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials: LoginFormData): Promise<void> => {
    try {
      setAuthState((prev) => ({ ...prev, isLoading: true }));

      // For demo purposes, we'll simulate a successful login
      // In real app, use: const user = await authAPI.login(credentials);
      const user: User = {
        id: 1,
        firstName: "John",
        lastName: "Doe",
        email: credentials.email,
        username: credentials.email.split("@")[0],
        phone: "+1234567890",
        image: "https://via.placeholder.com/150",
        gender: "",
      };

      const token = "demo-token-" + Date.now();

      // Store auth data
      localStorage.setItem("authToken", token);
      localStorage.setItem("userData", JSON.stringify(user));

      setAuthState({
        user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      setAuthState((prev) => ({ ...prev, isLoading: true }));

      // Call logout API
      await authAPI.logout();

      // Clear stored auth data
      localStorage.removeItem("authToken");
      localStorage.removeItem("userData");

      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    } catch (error) {
      console.error("Logout error:", error);
      // Even if API fails, clear local data
      localStorage.removeItem("authToken");
      localStorage.removeItem("userData");

      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  };

  return {
    ...authState,
    login,
    logout,
  };
};
