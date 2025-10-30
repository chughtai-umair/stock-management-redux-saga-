import { call, put, takeEvery, takeLatest } from "redux-saga/effects";
import {
  FETCH_PRODUCTS_REQUEST,
  ADD_PRODUCT_REQUEST,
  DELETE_PRODUCT_REQUEST,
} from "./ProductType";
import type {
  Product,
  AddProductRequest,
  DeleteProductRequest,
} from "./ProductType";
import {
  fetchProductsSuccess,
  fetchProductsFailure,
  addProductSuccess,
  addProductFailure,
  deleteProductSuccess,
} from "./ProductAction";

// API calls
const fetchProductsApi = async (): Promise<Product[]> => {
  const response = await fetch("https://fakestoreapi.com/products");
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  return response.json();
};

const addProductApi = async (
  product: Omit<Product, "id">
): Promise<Product> => {
  const response = await fetch("https://fakestoreapi.com/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });
  if (!response.ok) {
    throw new Error("Failed to add product");
  }
  return response.json();
};

const deleteProductApi = async (id: number): Promise<void> => {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Failed to delete product");
  }
};

// Saga functions
function* fetchProductsSaga() {
  try {
    const products: Product[] = yield call(fetchProductsApi);
    yield put(fetchProductsSuccess(products));
  } catch (error) {
    yield put(
      fetchProductsFailure(
        error instanceof Error ? error.message : "Unknown error"
      )
    );
  }
}

function* addProductSaga(action: AddProductRequest) {
  try {
    yield call(addProductApi, action.payload);
    // Since fake API returns id: 21, let's generate a proper id
    const productWithId = {
      ...action.payload,
      id: Date.now(), // Generate unique id
    };
    yield put(addProductSuccess(productWithId));
  } catch (error) {
    yield put(
      addProductFailure(
        error instanceof Error ? error.message : "Unknown error"
      )
    );
  }
}

function* deleteProductSaga(action: DeleteProductRequest) {
  try {
    yield call(deleteProductApi, action.payload);
    yield put(deleteProductSuccess(action.payload));
  } catch (error) {
    console.error("Delete failed:", error);
    // Still remove from UI even if API call fails (fake API)
    yield put(deleteProductSuccess(action.payload));
  }
}

// Watcher sagas
export function* watchFetchProducts() {
  yield takeLatest(FETCH_PRODUCTS_REQUEST, fetchProductsSaga);
}

export function* watchAddProduct() {
  yield takeEvery(ADD_PRODUCT_REQUEST, addProductSaga);
}

export function* watchDeleteProduct() {
  yield takeEvery(DELETE_PRODUCT_REQUEST, deleteProductSaga);
}

// Root saga
export function* productSaga() {
  yield takeLatest(FETCH_PRODUCTS_REQUEST, fetchProductsSaga);
  yield takeEvery(ADD_PRODUCT_REQUEST, addProductSaga);
  yield takeEvery(DELETE_PRODUCT_REQUEST, deleteProductSaga);
}
