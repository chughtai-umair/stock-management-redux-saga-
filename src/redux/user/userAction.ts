import { createAction } from "@reduxjs/toolkit";
import type { User, CreateUserData } from "../../types";

// Fetch Users Actions
export const fetchUsersRequest = createAction("users/fetchUsersRequest");
export const fetchUsersSuccess = createAction<{
  users: User[];
  total: number;
  skip: number;
  limit: number;
}>("users/fetchUsersSuccess");
export const fetchUsersFailure = createAction<string>(
  "users/fetchUsersFailure"
);

// Add User Actions
export const addUserRequest = createAction<CreateUserData>(
  "users/addUserRequest"
);
export const addUserSuccess = createAction<User>("users/addUserSuccess");
export const addUserFailure = createAction<string>("users/addUserFailure");

// Update User Actions
export const updateUserRequest = createAction<{
  id: number;
  data: Partial<User>;
}>("users/updateUserRequest");
export const updateUserSuccess = createAction<User>("users/updateUserSuccess");
export const updateUserFailure = createAction<string>(
  "users/updateUserFailure"
);

// Delete User Actions
export const deleteUserRequest = createAction<number>(
  "users/deleteUserRequest"
);
export const deleteUserSuccess = createAction<number>(
  "users/deleteUserSuccess"
);
export const deleteUserFailure = createAction<string>(
  "users/deleteUserFailure"
);
