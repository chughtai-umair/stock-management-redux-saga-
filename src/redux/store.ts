import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import { productReducer } from "./products/ProductReducer";
import { salesReducer } from "./sales/SalesReducer";
import { userReducer } from "./user/userReducer";
import { purchaseReducer } from "./purchase/purchaseReducer";
import { stockReducer } from "./stock/stockReducer";
import { productSaga } from "./products/ProductSaga";
import { salesSaga } from "./sales/SalesSaga";
import { userSaga } from "./user/userSaga";
import { purchaseSaga } from "./purchase/purchaseSaga";
import { stockSaga } from "./stock/stockSaga";
import { all } from "redux-saga/effects";

const sagaMiddleware = createSagaMiddleware();

function* rootSaga() {
  yield all([
    productSaga(),
    salesSaga(),
    userSaga(),
    purchaseSaga(),
    stockSaga(),
  ]);
}

import { combineReducers } from "@reduxjs/toolkit";

const rootReducer = combineReducers({
  products: productReducer,
  sales: salesReducer,
  users: userReducer,
  purchases: purchaseReducer,
  stock: stockReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
