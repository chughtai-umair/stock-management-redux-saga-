import type { Action } from "redux";

export interface SalesRow {
  Name: string;
  Category: string;
  Qty: number;
  Price: number;
  Stock_Value: number;
  Amount: number;
  groupId?: string;
  batch_id?: string;
  length?: number;
}

export interface Sale {
  id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  sale_date: string;
  total_amount: number;
  total_qty: number;
  items: SalesRow[];
  status: "pending" | "completed" | "cancelled";
}

export interface SalesState {
  sales: Sale[];
  loading: boolean;
  error: string | null;
  addLoading: boolean;
  addError: string | null;
}

// Action Types
export const FETCH_SALES_REQUEST = "FETCH_SALES_REQUEST";
export const FETCH_SALES_SUCCESS = "FETCH_SALES_SUCCESS";
export const FETCH_SALES_FAILURE = "FETCH_SALES_FAILURE";

export const ADD_SALE_REQUEST = "ADD_SALE_REQUEST";
export const ADD_SALE_SUCCESS = "ADD_SALE_SUCCESS";
export const ADD_SALE_FAILURE = "ADD_SALE_FAILURE";

export const DELETE_SALE_REQUEST = "DELETE_SALE_REQUEST";
export const DELETE_SALE_SUCCESS = "DELETE_SALE_SUCCESS";

export const UPDATE_SALE_STATUS_REQUEST = "UPDATE_SALE_STATUS_REQUEST";
export const UPDATE_SALE_STATUS_SUCCESS = "UPDATE_SALE_STATUS_SUCCESS";
export const UPDATE_SALE_STATUS_FAILURE = "UPDATE_SALE_STATUS_FAILURE";

// Action Interfaces
export interface FetchSalesRequest extends Action<typeof FETCH_SALES_REQUEST> {
  type: typeof FETCH_SALES_REQUEST;
  [key: string]: any;
}

export interface FetchSalesSuccess extends Action<typeof FETCH_SALES_SUCCESS> {
  type: typeof FETCH_SALES_SUCCESS;
  payload: Sale[];
  [key: string]: any;
}

export interface FetchSalesFailure extends Action<typeof FETCH_SALES_FAILURE> {
  type: typeof FETCH_SALES_FAILURE;
  payload: string;
  [key: string]: any;
}

export interface AddSaleRequest extends Action<typeof ADD_SALE_REQUEST> {
  type: typeof ADD_SALE_REQUEST;
  payload: Omit<Sale, "id">;
  [key: string]: any;
}

export interface AddSaleSuccess extends Action<typeof ADD_SALE_SUCCESS> {
  type: typeof ADD_SALE_SUCCESS;
  payload: Sale;
  [key: string]: any;
}

export interface AddSaleFailure extends Action<typeof ADD_SALE_FAILURE> {
  type: typeof ADD_SALE_FAILURE;
  payload: string;
  [key: string]: any;
}

export interface DeleteSaleRequest extends Action<typeof DELETE_SALE_REQUEST> {
  type: typeof DELETE_SALE_REQUEST;
  payload: number;
  [key: string]: any;
}

export interface DeleteSaleSuccess extends Action<typeof DELETE_SALE_SUCCESS> {
  type: typeof DELETE_SALE_SUCCESS;
  payload: number;
  [key: string]: any;
}

export interface UpdateSaleStatusRequest
  extends Action<typeof UPDATE_SALE_STATUS_REQUEST> {
  type: typeof UPDATE_SALE_STATUS_REQUEST;
  payload: { id: number; status: string };
}
export interface UpdateSaleStatusSuccess
  extends Action<typeof UPDATE_SALE_STATUS_SUCCESS> {
  type: typeof UPDATE_SALE_STATUS_SUCCESS;
  payload: Sale;
}
export interface UpdateSaleStatusFailure
  extends Action<typeof UPDATE_SALE_STATUS_FAILURE> {
  type: typeof UPDATE_SALE_STATUS_FAILURE;
  payload: string;
}

export type SalesActionTypes =
  | FetchSalesRequest
  | FetchSalesSuccess
  | FetchSalesFailure
  | AddSaleRequest
  | AddSaleSuccess
  | AddSaleFailure
  | DeleteSaleRequest
  | DeleteSaleSuccess
  | UpdateSaleStatusRequest
  | UpdateSaleStatusSuccess
  | UpdateSaleStatusFailure;
