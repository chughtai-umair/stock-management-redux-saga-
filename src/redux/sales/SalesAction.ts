import {
  FETCH_SALES_REQUEST,
  FETCH_SALES_SUCCESS,
  FETCH_SALES_FAILURE,
  ADD_SALE_REQUEST,
  ADD_SALE_SUCCESS,
  ADD_SALE_FAILURE,
  DELETE_SALE_REQUEST,
  DELETE_SALE_SUCCESS,
  UPDATE_SALE_STATUS_REQUEST,
  UPDATE_SALE_STATUS_SUCCESS,
  UPDATE_SALE_STATUS_FAILURE,
} from "./SalesType";
import type { Sale, SalesActionTypes } from "./SalesType";

// Fetch Sales Actions
export const fetchSalesRequest = (): SalesActionTypes => ({
  type: FETCH_SALES_REQUEST,
});

export const fetchSalesSuccess = (sales: Sale[]): SalesActionTypes => ({
  type: FETCH_SALES_SUCCESS,
  payload: sales,
});

export const fetchSalesFailure = (error: string): SalesActionTypes => ({
  type: FETCH_SALES_FAILURE,
  payload: error,
});

// Add Sale Actions
export const addSaleRequest = (sale: Omit<Sale, "id">): SalesActionTypes => ({
  type: ADD_SALE_REQUEST,
  payload: sale,
});

export const addSaleSuccess = (sale: Sale): SalesActionTypes => ({
  type: ADD_SALE_SUCCESS,
  payload: sale,
});

export const addSaleFailure = (error: string): SalesActionTypes => ({
  type: ADD_SALE_FAILURE,
  payload: error,
});

// Delete Sale Actions
export const deleteSaleRequest = (id: number): SalesActionTypes => ({
  type: DELETE_SALE_REQUEST,
  payload: id,
});

export const deleteSaleSuccess = (id: number): SalesActionTypes => ({
  type: DELETE_SALE_SUCCESS,
  payload: id,
});

// Update Sale Status Action
export const updateSaleStatusRequest = (
  id: number,
  status: string
): SalesActionTypes => ({
  type: UPDATE_SALE_STATUS_REQUEST,
  payload: { id, status },
});

export const updateSaleStatusSuccess = (sale: Sale): SalesActionTypes => ({
  type: UPDATE_SALE_STATUS_SUCCESS,
  payload: sale,
});

export const updateSaleStatusFailure = (error: string): SalesActionTypes => ({
  type: UPDATE_SALE_STATUS_FAILURE,
  payload: error,
});
