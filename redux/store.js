import { configureStore } from "@reduxjs/toolkit";
// detailed path is fine, but '@reduxjs/toolkit/query' is the standard public export
import { setupListeners } from "@reduxjs/toolkit/dist/query"; 
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage/session";
import appReducer from "./index";
import { appMiddlewares } from "./index";

// 1. Import the new API Slice
import { platformApi } from "./apis/platformApi";

const persistConfig = {
  key: "root",
  version: 1,
  storage,
  // 2. Add 'platformApi' to whitelist. 
  // This caches the static data (countries, cities) in session storage 
  // so it loads instantly on refresh.
  whitelist: ["authApi", "platformApi"], 
  debug: false,
};

const persistedReducer = persistReducer(persistConfig, appReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware({
      immutableCheck: { warnAfter: 128 },
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
        ],
        warnAfter: 128,
      },
    })
    .concat(appMiddlewares); 
  },
});

setupListeners(store.dispatch);

let persistor = persistStore(store);

export { store, persistor };