import axios from "axios";
import type { User, CreateUserData } from "../types";

const API_URL = "https://dummyjson.com/users";

export const userService = {
  getUsers: async (): Promise<{
    users: User[];
    total: number;
    skip: number;
    limit: number;
  }> => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Failed to fetch users");
    }
  },

  getUser: async (id: number): Promise<User> => {
    try {
      const response = await axios.get(`${API_URL}/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Failed to fetch user");
    }
  },

  addUser: async (data: CreateUserData): Promise<User> => {
    try {
      const response = await axios.post(`${API_URL}/add`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Failed to create user");
    }
  },

  updateUser: async (id: number, data: Partial<User>): Promise<User> => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Failed to update user");
    }
  },

  deleteUser: async (
    id: number
  ): Promise<{
    id: number;
    firstName: string;
    lastName: string;
    username: string;
    email: string;
    isDeleted: boolean;
    deletedOn: string;
  }> => {
    try {
      const response = await axios.delete(`${API_URL}/${id}`);
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Failed to delete user");
    }
  },
};
