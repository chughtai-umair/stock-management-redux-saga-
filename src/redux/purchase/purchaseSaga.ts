import { call, put, takeEvery } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";
import { purchaseService } from "../../api/purchaseService";
import type { Purchase, CreatePurchaseData } from "../../types/purchase";
import {
  fetchPurchasesRequest,
  fetchPurchasesSuccess,
  fetchPurchasesFailure,
  addPurchaseRequest,
  addPurchaseSuccess,
  addPurchaseFailure,
  updatePurchaseRequest,
  updatePurchaseSuccess,
  updatePurchaseFailure,
  deletePurchaseRequest,
  deletePurchaseSuccess,
  deletePurchaseFailure,
  fetchSuppliersRequest,
  fetchSuppliersSuccess,
  fetchSuppliersFailure,
} from "./purchaseAction";

// Fetch Purchases Saga
function* fetchPurchasesSaga(): Generator<any, void, any> {
  try {
    const response = yield call(purchaseService.getPurchases);
    yield put(
      fetchPurchasesSuccess({
        purchases: response.purchases,
        total: response.total,
        skip: response.skip,
        limit: response.limit,
      })
    );
  } catch (error: any) {
    yield put(
      fetchPurchasesFailure(error.message || "Failed to fetch purchases")
    );
  }
}

// Add Purchase Saga
function* addPurchaseSaga(
  action: PayloadAction<CreatePurchaseData>
): Generator<any, void, any> {
  try {
    const newPurchase = yield call(
      purchaseService.createPurchase,
      action.payload
    );
    yield put(addPurchaseSuccess(newPurchase));
  } catch (error: any) {
    yield put(addPurchaseFailure(error.message || "Failed to add purchase"));
  }
}

// Update Purchase Saga
function* updatePurchaseSaga(
  action: PayloadAction<{ id: number; data: Partial<Purchase> }>
): Generator<any, void, any> {
  try {
    const updatedPurchase = yield call(
      purchaseService.updatePurchase,
      action.payload.id,
      action.payload.data
    );
    yield put(updatePurchaseSuccess(updatedPurchase));
  } catch (error: any) {
    yield put(
      updatePurchaseFailure(error.message || "Failed to update purchase")
    );
  }
}

// Delete Purchase Saga
function* deletePurchaseSaga(
  action: PayloadAction<number>
): Generator<any, void, any> {
  try {
    yield call(purchaseService.deletePurchase, action.payload);
    yield put(deletePurchaseSuccess(action.payload));
  } catch (error: any) {
    yield put(
      deletePurchaseFailure(error.message || "Failed to delete purchase")
    );
  }
}

// Fetch Suppliers Saga
function* fetchSuppliersSaga(): Generator<any, void, any> {
  try {
    const suppliers = yield call(purchaseService.getSuppliers);
    yield put(fetchSuppliersSuccess(suppliers));
  } catch (error: any) {
    yield put(
      fetchSuppliersFailure(error.message || "Failed to fetch suppliers")
    );
  }
}

// Root Purchase Saga
export function* purchaseSaga() {
  yield takeEvery(fetchPurchasesRequest.type, fetchPurchasesSaga);
  yield takeEvery(addPurchaseRequest.type, addPurchaseSaga);
  yield takeEvery(updatePurchaseRequest.type, updatePurchaseSaga);
  yield takeEvery(deletePurchaseRequest.type, deletePurchaseSaga);
  yield takeEvery(fetchSuppliersRequest.type, fetchSuppliersSaga);
}
