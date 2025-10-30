import { call, put, takeEvery } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";
import {
  stockDBService,
  type StockTransaction,
} from "../../api/stockDBService";
import {
  fetchStockTransactionsRequest,
  fetchStockTransactionsSuccess,
  fetchStockTransactionsFailure,
  addStockTransactionRequest,
  addStockTransactionSuccess,
  addStockTransactionFailure,
  deleteStockTransactionRequest,
  deleteStockTransactionSuccess,
  deleteStockTransactionFailure,
  fetchStockSummaryRequest,
  fetchStockSummarySuccess,
  fetchStockSummaryFailure,
} from "./stockAction";

// Fetch Stock Transactions Saga
function* fetchStockTransactionsSaga(): Generator<any, void, any> {
  try {
    const transactions = yield call(
      stockDBService.getAllStockTransactions.bind(stockDBService)
    );
    yield put(fetchStockTransactionsSuccess(transactions));
  } catch (error: any) {
    yield put(
      fetchStockTransactionsFailure(
        error.message || "Failed to fetch stock transactions"
      )
    );
  }
}

// Add Stock Transaction Saga
function* addStockTransactionSaga(
  action: PayloadAction<Omit<StockTransaction, "id" | "createdAt">>
): Generator<any, void, any> {
  try {
    const newTransaction = yield call(
      stockDBService.addStockTransaction.bind(stockDBService),
      action.payload
    );
    yield put(addStockTransactionSuccess(newTransaction));
    // Refresh the transactions list
    yield call(fetchStockTransactionsSaga);
    // Refresh stock summary
    yield call(fetchStockSummarySaga);
  } catch (error: any) {
    yield put(
      addStockTransactionFailure(
        error.message || "Failed to add stock transaction"
      )
    );
  }
}

// Delete Stock Transaction Saga
function* deleteStockTransactionSaga(
  action: PayloadAction<number>
): Generator<any, void, any> {
  try {
    yield call(
      stockDBService.deleteStockTransaction.bind(stockDBService),
      action.payload
    );
    yield put(deleteStockTransactionSuccess(action.payload));
    // Refresh stock summary
    yield call(fetchStockSummarySaga);
  } catch (error: any) {
    yield put(
      deleteStockTransactionFailure(
        error.message || "Failed to delete stock transaction"
      )
    );
  }
}

// Fetch Stock Summary Saga
function* fetchStockSummarySaga(): Generator<any, void, any> {
  try {
    const stockSummary = yield call(
      stockDBService.getStockSummary.bind(stockDBService)
    );
    yield put(fetchStockSummarySuccess(stockSummary));
  } catch (error: any) {
    yield put(
      fetchStockSummaryFailure(error.message || "Failed to fetch stock summary")
    );
  }
}

// Root Stock Saga
export function* stockSaga() {
  yield takeEvery(
    fetchStockTransactionsRequest.type,
    fetchStockTransactionsSaga
  );
  yield takeEvery(addStockTransactionRequest.type, addStockTransactionSaga);
  yield takeEvery(
    deleteStockTransactionRequest.type,
    deleteStockTransactionSaga
  );
  yield takeEvery(fetchStockSummaryRequest.type, fetchStockSummarySaga);
}
