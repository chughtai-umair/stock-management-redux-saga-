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
import type { ProductState, ProductActionTypes } from "./ProductType";
import type { UnknownAction } from "@reduxjs/toolkit";

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
  categories: [],
  addLoading: false,
  addError: null,
};

function isProductAction(action: UnknownAction): action is ProductActionTypes {
  return [
    FETCH_PRODUCTS_REQUEST,
    FETCH_PRODUCTS_SUCCESS,
    FETCH_PRODUCTS_FAILURE,
    ADD_PRODUCT_REQUEST,
    ADD_PRODUCT_SUCCESS,
    ADD_PRODUCT_FAILURE,
    DELETE_PRODUCT_REQUEST,
    DELETE_PRODUCT_SUCCESS,
  ].includes(action.type);
}

export const productReducer = (
  state = initialState,
  action: UnknownAction
): ProductState => {
  if (!isProductAction(action)) {
    return state;
  }

  switch (action.type) {
    case FETCH_PRODUCTS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case FETCH_PRODUCTS_SUCCESS:
      const categories = [
        ...new Set(action.payload.map((product) => product.category)),
      ];
      return {
        ...state,
        loading: false,
        products: action.payload,
        categories,
        error: null,
      };

    case FETCH_PRODUCTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case ADD_PRODUCT_REQUEST:
      return {
        ...state,
        addLoading: true,
        addError: null,
      };

    case ADD_PRODUCT_SUCCESS:
      return {
        ...state,
        addLoading: false,
        products: [...state.products, action.payload],
        addError: null,
      };

    case ADD_PRODUCT_FAILURE:
      return {
        ...state,
        addLoading: false,
        addError: action.payload,
      };

    case DELETE_PRODUCT_REQUEST:
      return {
        ...state,
        loading: true,
      };

    case DELETE_PRODUCT_SUCCESS:
      return {
        ...state,
        loading: false,
        products: state.products.filter(
          (product) => product.id !== action.payload
        ),
      };

    default:
      return state;
  }
};
