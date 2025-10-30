import type { Action } from "redux";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  categories: string[];
  addLoading: boolean;
  addError: string | null;
}

// Action Types
export const FETCH_PRODUCTS_REQUEST = "FETCH_PRODUCTS_REQUEST";
export const FETCH_PRODUCTS_SUCCESS = "FETCH_PRODUCTS_SUCCESS";
export const FETCH_PRODUCTS_FAILURE = "FETCH_PRODUCTS_FAILURE";

export const ADD_PRODUCT_REQUEST = "ADD_PRODUCT_REQUEST";
export const ADD_PRODUCT_SUCCESS = "ADD_PRODUCT_SUCCESS";
export const ADD_PRODUCT_FAILURE = "ADD_PRODUCT_FAILURE";

export const DELETE_PRODUCT_REQUEST = "DELETE_PRODUCT_REQUEST";
export const DELETE_PRODUCT_SUCCESS = "DELETE_PRODUCT_SUCCESS";

// Action Interfaces
export interface FetchProductsRequest
  extends Action<typeof FETCH_PRODUCTS_REQUEST> {
  type: typeof FETCH_PRODUCTS_REQUEST;
  [key: string]: any;
}

export interface FetchProductsSuccess
  extends Action<typeof FETCH_PRODUCTS_SUCCESS> {
  type: typeof FETCH_PRODUCTS_SUCCESS;
  payload: Product[];
  [key: string]: any;
}

export interface FetchProductsFailure
  extends Action<typeof FETCH_PRODUCTS_FAILURE> {
  type: typeof FETCH_PRODUCTS_FAILURE;
  payload: string;
  [key: string]: any;
}

export interface AddProductRequest extends Action<typeof ADD_PRODUCT_REQUEST> {
  type: typeof ADD_PRODUCT_REQUEST;
  payload: Omit<Product, "id">;
  [key: string]: any;
}

export interface AddProductSuccess extends Action<typeof ADD_PRODUCT_SUCCESS> {
  type: typeof ADD_PRODUCT_SUCCESS;
  payload: Product;
  [key: string]: any;
}

export interface AddProductFailure extends Action<typeof ADD_PRODUCT_FAILURE> {
  type: typeof ADD_PRODUCT_FAILURE;
  payload: string;
  [key: string]: any;
}

export interface DeleteProductRequest
  extends Action<typeof DELETE_PRODUCT_REQUEST> {
  type: typeof DELETE_PRODUCT_REQUEST;
  payload: number;
  [key: string]: any;
}

export interface DeleteProductSuccess
  extends Action<typeof DELETE_PRODUCT_SUCCESS> {
  type: typeof DELETE_PRODUCT_SUCCESS;
  payload: number;
  [key: string]: any;
}

export type ProductActionTypes =
  | FetchProductsRequest
  | FetchProductsSuccess
  | FetchProductsFailure
  | AddProductRequest
  | AddProductSuccess
  | AddProductFailure
  | DeleteProductRequest
  | DeleteProductSuccess;
