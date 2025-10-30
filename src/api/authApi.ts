import axios from "axios";
import type { LoginFormData, User, Product } from "../types";

const DUMMY_JSON_BASE_URL = "https://dummyjson.com";
const FAKE_STORE_BASE_URL = "https://fakestoreapi.com";

// Create axios instances
const dummyJsonApi = axios.create({
  baseURL: DUMMY_JSON_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const fakeStoreApi = axios.create({
  baseURL: FAKE_STORE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests if available
dummyJsonApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: async (credentials: LoginFormData): Promise<User> => {
    try {
      const response = await dummyJsonApi.post("/auth/login", credentials);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Login failed");
    }
  },

  logout: async (): Promise<void> => {
    // Simulate logout API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 500);
    });
  },

  getCurrentUser: async (): Promise<User> => {
    try {
      const response = await dummyJsonApi.get("/auth/me");
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to get user data"
      );
    }
  },
};

export const productsAPI = {
  getProducts: async (): Promise<Product[]> => {
    try {
      const response = await fakeStoreApi.get("/products");
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch products"
      );
    }
  },

  getProduct: async (id: number): Promise<Product> => {
    try {
      const response = await fakeStoreApi.get(`/products/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to fetch product"
      );
    }
  },

  createProduct: async (product: Omit<Product, "id">): Promise<Product> => {
    try {
      const response = await fakeStoreApi.post("/products", product);
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to create product"
      );
    }
  },

  updateProduct: async (
    id: number,
    product: Partial<Product>
  ): Promise<Product> => {
    try {
      const response = await fakeStoreApi.put(`/products/${id}`, product);
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to update product"
      );
    }
  },

  deleteProduct: async (id: number): Promise<void> => {
    try {
      await fakeStoreApi.delete(`/products/${id}`);
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Failed to delete product"
      );
    }
  },
};
