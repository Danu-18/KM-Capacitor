import { combineReducers } from "@reduxjs/toolkit";

import { authApi } from "./apis/authApi";
import { sliderApi } from "./apis/sliderApi";
import { profileApi } from "./apis/profileApi";
import { tournamentsApi } from "./apis/tournamentsApi";
import { muqablaApi } from "./apis/muqablaApi";
import { arenaApi } from "./apis/arenaApi";
import { updateProfileApi } from "./apis/updateProfileApi";
import { platformApi } from "./apis/platformApi";
import { parentApi } from "./apis/parentApi";

// ✅ 1. Import the new Parent Slice (NOT the API)
import parentReducer from "./slices/parentSlice"; 

// ============================================
// Root Reducer - Register New API Slices Here
// ============================================
const appReducer = combineReducers({
    [authApi.reducerPath]: authApi.reducer,
    [sliderApi.reducerPath]: sliderApi.reducer,
    [profileApi.reducerPath]: profileApi.reducer,
    [tournamentsApi.reducerPath]: tournamentsApi.reducer,
    [muqablaApi.reducerPath]: muqablaApi.reducer,
    [arenaApi.reducerPath]: arenaApi.reducer,
    [updateProfileApi.reducerPath]: updateProfileApi.reducer,
    [platformApi.reducerPath]: platformApi.reducer,
    [parentApi.reducerPath]: parentApi.reducer,
    parent: parentReducer, 
});

// ============================================
// Middleware Array - Register New API Middleware Here
// ============================================
export const appMiddlewares = [
    authApi.middleware,
    sliderApi.middleware,
    profileApi.middleware,
    tournamentsApi.middleware,
    muqablaApi.middleware,
    arenaApi.middleware,
    updateProfileApi.middleware,
    platformApi.middleware,
    parentApi.middleware,
    // Note: Slices (like parentReducer) do NOT go here. Only APIs.
];

// Higher-order reducer that resets the whole state tree on "userLogout".
const resetEnhancer = (rootReducer) => (state, action) => {
    if (action.type !== "userLogout") return rootReducer(state, action);

    const newState = rootReducer(undefined, {});
    return newState;
};

const rootReducer = resetEnhancer(appReducer);

export default rootReducer;