import { createReducer } from "@reduxjs/toolkit";
import type { UserState } from "./userType";
import {
  fetchUsersRequest,
  fetchUsersSuccess,
  fetchUsersFailure,
  addUserRequest,
  addUserSuccess,
  addUserFailure,
  updateUserRequest,
  updateUserSuccess,
  updateUserFailure,
  deleteUserRequest,
  deleteUserSuccess,
  deleteUserFailure,
} from "./userAction";

const initialState: UserState = {
  users: [],
  total: 0,
  loading: false,
  error: null,
};

export const userReducer = createReducer(initialState, (builder) => {
  builder
    // Fetch Users
    .addCase(fetchUsersRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchUsersSuccess, (state, action) => {
      state.loading = false;
      state.users = action.payload.users;
      state.total = action.payload.total;
      state.error = null;
    })
    .addCase(fetchUsersFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    // Add User
    .addCase(addUserRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(addUserSuccess, (state, action) => {
      state.loading = false;
      state.users.unshift(action.payload);
      state.total += 1;
      state.error = null;
    })
    .addCase(addUserFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    // Update User
    .addCase(updateUserRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(updateUserSuccess, (state, action) => {
      state.loading = false;
      const index = state.users.findIndex(
        (user) => user.id === action.payload.id
      );
      if (index !== -1) {
        state.users[index] = action.payload;
      }
      state.error = null;
    })
    .addCase(updateUserFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    // Delete User
    .addCase(deleteUserRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(deleteUserSuccess, (state, action) => {
      state.loading = false;
      state.users = state.users.filter((user) => user.id !== action.payload);
      state.total -= 1;
      state.error = null;
    })
    .addCase(deleteUserFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
});
