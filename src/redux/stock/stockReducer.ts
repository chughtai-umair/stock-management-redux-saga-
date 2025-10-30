import { createReducer } from "@reduxjs/toolkit";
import type { StockState } from "./stockType";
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

const initialState: StockState = {
  transactions: [],
  stockSummary: [],
  loading: false,
  error: null,
};

export const stockReducer = createReducer(initialState, (builder) => {
  builder
    // Fetch Stock Transactions
    .addCase(fetchStockTransactionsRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchStockTransactionsSuccess, (state, action) => {
      state.loading = false;
      state.transactions = action.payload;
      state.error = null;
    })
    .addCase(fetchStockTransactionsFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    // Add Stock Transaction
    .addCase(addStockTransactionRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(addStockTransactionSuccess, (state, action) => {
      state.loading = false;
      state.transactions.unshift(action.payload); // Add at the top
      state.error = null;
    })
    .addCase(addStockTransactionFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    // Delete Stock Transaction
    .addCase(deleteStockTransactionRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(deleteStockTransactionSuccess, (state, action) => {
      state.loading = false;
      state.transactions = state.transactions.filter(
        (transaction) => transaction.id !== action.payload
      );
      state.error = null;
    })
    .addCase(deleteStockTransactionFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    // Fetch Stock Summary
    .addCase(fetchStockSummaryRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchStockSummarySuccess, (state, action) => {
      state.loading = false;
      state.stockSummary = action.payload;
      state.error = null;
    })
    .addCase(fetchStockSummaryFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
});
