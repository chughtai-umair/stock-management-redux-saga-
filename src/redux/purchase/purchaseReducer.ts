import { createReducer } from "@reduxjs/toolkit";
import type { PurchaseState } from "./purchaseType";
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

const initialState: PurchaseState = {
  purchases: [],
  suppliers: [],
  total: 0,
  loading: false,
  error: null,
};

export const purchaseReducer = createReducer(initialState, (builder) => {
  builder
    // Fetch Purchases
    .addCase(fetchPurchasesRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchPurchasesSuccess, (state, action) => {
      state.loading = false;
      state.purchases = action.payload.purchases;
      state.total = action.payload.total;
      state.error = null;
    })
    .addCase(fetchPurchasesFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    // Add Purchase
    .addCase(addPurchaseRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(addPurchaseSuccess, (state, action) => {
      state.loading = false;
      state.purchases.unshift(action.payload);
      state.total += 1;
      state.error = null;
    })
    .addCase(addPurchaseFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    // Update Purchase
    .addCase(updatePurchaseRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(updatePurchaseSuccess, (state, action) => {
      state.loading = false;
      const index = state.purchases.findIndex(
        (purchase) => purchase.id === action.payload.id
      );
      if (index !== -1) {
        state.purchases[index] = action.payload;
      }
      state.error = null;
    })
    .addCase(updatePurchaseFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    // Delete Purchase
    .addCase(deletePurchaseRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(deletePurchaseSuccess, (state, action) => {
      state.loading = false;
      state.purchases = state.purchases.filter(
        (purchase) => purchase.id !== action.payload
      );
      state.total -= 1;
      state.error = null;
    })
    .addCase(deletePurchaseFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })

    // Fetch Suppliers
    .addCase(fetchSuppliersRequest, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchSuppliersSuccess, (state, action) => {
      state.loading = false;
      state.suppliers = action.payload;
      state.error = null;
    })
    .addCase(fetchSuppliersFailure, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
});
