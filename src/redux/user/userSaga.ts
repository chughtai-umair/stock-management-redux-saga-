import { call, put, takeEvery } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";
import { userService } from "../../api/userService";
import type { User, CreateUserData } from "../../types";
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

// Fetch Users Saga
function* fetchUsersSaga(): Generator<any, void, any> {
  try {
    const response = yield call(userService.getUsers);
    yield put(
      fetchUsersSuccess({
        users: response.users,
        total: response.total,
        skip: response.skip,
        limit: response.limit,
      })
    );
  } catch (error: any) {
    yield put(fetchUsersFailure(error.message || "Failed to fetch users"));
  }
}

// Add User Saga
function* addUserSaga(
  action: PayloadAction<CreateUserData>
): Generator<any, void, any> {
  try {
    const newUser = yield call(userService.addUser, action.payload);
    yield put(addUserSuccess(newUser));
  } catch (error: any) {
    yield put(addUserFailure(error.message || "Failed to add user"));
  }
}

// Update User Saga
function* updateUserSaga(
  action: PayloadAction<{ id: number; data: Partial<User> }>
): Generator<any, void, any> {
  try {
    const updatedUser = yield call(
      userService.updateUser,
      action.payload.id,
      action.payload.data
    );
    yield put(updateUserSuccess(updatedUser));
  } catch (error: any) {
    yield put(updateUserFailure(error.message || "Failed to update user"));
  }
}

// Delete User Saga
function* deleteUserSaga(
  action: PayloadAction<number>
): Generator<any, void, any> {
  try {
    yield call(userService.deleteUser, action.payload);
    yield put(deleteUserSuccess(action.payload));
  } catch (error: any) {
    yield put(deleteUserFailure(error.message || "Failed to delete user"));
  }
}

// Root User Saga
export function* userSaga() {
  yield takeEvery(fetchUsersRequest.type, fetchUsersSaga);
  yield takeEvery(addUserRequest.type, addUserSaga);
  yield takeEvery(updateUserRequest.type, updateUserSaga);
  yield takeEvery(deleteUserRequest.type, deleteUserSaga);
}
