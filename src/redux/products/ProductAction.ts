import {
  FETCH_PRODUCTS_REQUEST,
  FETCH_PRODUCTS_SUCCESS,
  FETCH_PRODUCTS_FAILURE,
  ADD_PRODUCT_REQUEST,
  ADD_PRODUCT_SUCCESS,
  ADD_PRODUCT_FAILURE,
  DELETE_PRODUCT_REQUEST,
  DELETE_PRODUCT_SUCCESS,
} from "./ProductType";
import type { Product, ProductActionTypes } from "./ProductType";

// Fetch Products Actions
export const fetchProductsRequest = (): ProductActionTypes => ({
  type: FETCH_PRODUCTS_REQUEST,
});

export const fetchProductsSuccess = (
  products: Product[]
): ProductActionTypes => ({
  type: FETCH_PRODUCTS_SUCCESS,
  payload: products,
});

export const fetchProductsFailure = (error: string): ProductActionTypes => ({
  type: FETCH_PRODUCTS_FAILURE,
  payload: error,
});

// Add Product Actions
export const addProductRequest = (
  product: Omit<Product, "id">
): ProductActionTypes => ({
  type: ADD_PRODUCT_REQUEST,
  payload: product,
});

export const addProductSuccess = (product: Product): ProductActionTypes => ({
  type: ADD_PRODUCT_SUCCESS,
  payload: product,
});

export const addProductFailure = (error: string): ProductActionTypes => ({
  type: ADD_PRODUCT_FAILURE,
  payload: error,
});

// Delete Product Actions
export const deleteProductRequest = (id: number): ProductActionTypes => ({
  type: DELETE_PRODUCT_REQUEST,
  payload: id,
});

export const deleteProductSuccess = (id: number): ProductActionTypes => ({
  type: DELETE_PRODUCT_SUCCESS,
  payload: id,
});
