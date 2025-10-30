import { call, put, takeEvery } from "redux-saga/effects";
import {
  FETCH_SALES_REQUEST,
  ADD_SALE_REQUEST,
  DELETE_SALE_REQUEST,
  UPDATE_SALE_STATUS_REQUEST,
} from "./SalesType";
import type { AddSaleRequest, DeleteSaleRequest, Sale } from "./SalesType";
import {
  fetchSalesSuccess,
  fetchSalesFailure,
  addSaleSuccess,
  addSaleFailure,
  deleteSaleSuccess,
  updateSaleStatusSuccess,
  updateSaleStatusFailure,
} from "./SalesAction";
import {
  fetchSalesApi,
  addSaleApi,
  deleteSaleApi,
  updateSaleStatus,
} from "../../api/SalesApi";

function* fetchSalesSaga() {
  try {
    const sales: Sale[] = yield call(fetchSalesApi);
    yield put(fetchSalesSuccess(sales));
  } catch (error) {
    yield put(
      fetchSalesFailure(
        error instanceof Error ? error.message : "Unknown error"
      )
    );
  }
}

function* addSaleSaga(action: AddSaleRequest) {
  try {
    const newSale: Sale = yield call(addSaleApi, action.payload);
    yield put(addSaleSuccess(newSale));
  } catch (error) {
    yield put(
      addSaleFailure(error instanceof Error ? error.message : "Unknown error")
    );
  }
}

function* deleteSaleSaga(action: DeleteSaleRequest) {
  try {
    yield call(deleteSaleApi as any, action.payload);
    yield put(deleteSaleSuccess(action.payload));
  } catch (error) {
    console.error("Delete sale error:", error);
  }
}

function* updateSaleStatusSaga(
  action: any
): Generator<any, void, Sale | undefined> {
  try {
    const updatedSale: Sale | undefined = yield call(
      updateSaleStatus,
      action.payload.id,
      action.payload.status
    );
    if (updatedSale) {
      yield put(updateSaleStatusSuccess(updatedSale));
    } else {
      yield put(updateSaleStatusFailure("Sale not found"));
    }
  } catch (error: any) {
    yield put(
      updateSaleStatusFailure(error.message || "Failed to update sale status")
    );
  }
}

export function* salesSaga() {
  yield takeEvery(FETCH_SALES_REQUEST, fetchSalesSaga);
  yield takeEvery(ADD_SALE_REQUEST, addSaleSaga);
  yield takeEvery(DELETE_SALE_REQUEST, deleteSaleSaga);
  yield takeEvery(UPDATE_SALE_STATUS_REQUEST, updateSaleStatusSaga);
}
