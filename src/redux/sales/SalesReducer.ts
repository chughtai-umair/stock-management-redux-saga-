import {
  FETCH_SALES_REQUEST,
  FETCH_SALES_SUCCESS,
  FETCH_SALES_FAILURE,
  ADD_SALE_REQUEST,
  ADD_SALE_SUCCESS,
  ADD_SALE_FAILURE,
  DELETE_SALE_REQUEST,
  DELETE_SALE_SUCCESS,
} from "./SalesType";
import type { SalesState, SalesActionTypes } from "./SalesType";

const initialState: SalesState = {
  sales: [],
  loading: false,
  error: null,
  addLoading: false,
  addError: null,
};

function isSalesAction(action: SalesActionTypes): action is SalesActionTypes {
  return [
    FETCH_SALES_REQUEST,
    FETCH_SALES_SUCCESS,
    FETCH_SALES_FAILURE,
    ADD_SALE_REQUEST,
    ADD_SALE_SUCCESS,
    ADD_SALE_FAILURE,
    DELETE_SALE_REQUEST,
    DELETE_SALE_SUCCESS,
  ].includes(action.type);
}

export const salesReducer = (
  state = initialState,
  action: SalesActionTypes
): SalesState => {
  if (!isSalesAction(action)) {
    return state;
  }

  switch (action.type) {
    case FETCH_SALES_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case FETCH_SALES_SUCCESS:
      return {
        ...state,
        loading: false,
        sales: action.payload,
        error: null,
      };

    case FETCH_SALES_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case ADD_SALE_REQUEST:
      return {
        ...state,
        addLoading: true,
        addError: null,
      };

    case ADD_SALE_SUCCESS:
      return {
        ...state,
        addLoading: false,
        sales: [action.payload, ...state.sales], // Add new sale at the start
        addError: null,
      };

    case ADD_SALE_FAILURE:
      return {
        ...state,
        addLoading: false,
        addError: action.payload,
      };

    case DELETE_SALE_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case DELETE_SALE_SUCCESS:
      return {
        ...state,
        loading: false,
        sales: state.sales.filter((sale) => sale.id !== action.payload),
        error: null,
      };

    default:
      return state;
  }
};
