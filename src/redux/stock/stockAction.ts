import { createAction } from "@reduxjs/toolkit";
import type { StockTransaction, StockSummary } from "../../api/stockDBService";

// Fetch Stock Transactions Actions
export const fetchStockTransactionsRequest = createAction(
  "stock/fetchStockTransactionsRequest"
);
export const fetchStockTransactionsSuccess = createAction<StockTransaction[]>(
  "stock/fetchStockTransactionsSuccess"
);
export const fetchStockTransactionsFailure = createAction<string>(
  "stock/fetchStockTransactionsFailure"
);

// Add Stock Transaction Actions
export const addStockTransactionRequest = createAction<
  Omit<StockTransaction, "id" | "createdAt">
>("stock/addStockTransactionRequest");
export const addStockTransactionSuccess = createAction<StockTransaction>(
  "stock/addStockTransactionSuccess"
);
export const addStockTransactionFailure = createAction<string>(
  "stock/addStockTransactionFailure"
);

// Delete Stock Transaction Actions
export const deleteStockTransactionRequest = createAction<number>(
  "stock/deleteStockTransactionRequest"
);
export const deleteStockTransactionSuccess = createAction<number>(
  "stock/deleteStockTransactionSuccess"
);
export const deleteStockTransactionFailure = createAction<string>(
  "stock/deleteStockTransactionFailure"
);

// Fetch Stock Summary Actions
export const fetchStockSummaryRequest = createAction(
  "stock/fetchStockSummaryRequest"
);
export const fetchStockSummarySuccess = createAction<StockSummary[]>(
  "stock/fetchStockSummarySuccess"
);
export const fetchStockSummaryFailure = createAction<string>(
  "stock/fetchStockSummaryFailure"
);

// Get Current Stock Actions
export const getCurrentStockRequest = createAction<number>(
  "stock/getCurrentStockRequest"
);
export const getCurrentStockSuccess = createAction<{
  productId: number;
  stock: number;
}>("stock/getCurrentStockSuccess");
export const getCurrentStockFailure = createAction<string>(
  "stock/getCurrentStockFailure"
);
