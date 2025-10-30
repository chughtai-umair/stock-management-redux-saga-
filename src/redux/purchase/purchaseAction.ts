import { createAction } from "@reduxjs/toolkit";
import type {
  Purchase,
  CreatePurchaseData,
  Supplier,
} from "../../types/purchase";

// Fetch Purchases Actions
export const fetchPurchasesRequest = createAction(
  "purchases/fetchPurchasesRequest"
);
export const fetchPurchasesSuccess = createAction<{
  purchases: Purchase[];
  total: number;
  skip: number;
  limit: number;
}>("purchases/fetchPurchasesSuccess");
export const fetchPurchasesFailure = createAction<string>(
  "purchases/fetchPurchasesFailure"
);

// Add Purchase Actions
export const addPurchaseRequest = createAction<CreatePurchaseData>(
  "purchases/addPurchaseRequest"
);
export const addPurchaseSuccess = createAction<Purchase>(
  "purchases/addPurchaseSuccess"
);
export const addPurchaseFailure = createAction<string>(
  "purchases/addPurchaseFailure"
);

// Update Purchase Actions
export const updatePurchaseRequest = createAction<{
  id: number;
  data: Partial<Purchase>;
}>("purchases/updatePurchaseRequest");
export const updatePurchaseSuccess = createAction<Purchase>(
  "purchases/updatePurchaseSuccess"
);
export const updatePurchaseFailure = createAction<string>(
  "purchases/updatePurchaseFailure"
);

// Delete Purchase Actions
export const deletePurchaseRequest = createAction<number>(
  "purchases/deletePurchaseRequest"
);
export const deletePurchaseSuccess = createAction<number>(
  "purchases/deletePurchaseSuccess"
);
export const deletePurchaseFailure = createAction<string>(
  "purchases/deletePurchaseFailure"
);

// Fetch Suppliers Actions
export const fetchSuppliersRequest = createAction(
  "purchases/fetchSuppliersRequest"
);
export const fetchSuppliersSuccess = createAction<Supplier[]>(
  "purchases/fetchSuppliersSuccess"
);
export const fetchSuppliersFailure = createAction<string>(
  "purchases/fetchSuppliersFailure"
);
