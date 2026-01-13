## Redux & RTK Query Overview

This folder contains all Redux-related setup for the app, built on top of **Redux Toolkit** and **RTK Query**.

At a high level:

- `store.js` – configures the Redux store and redux-persist.
- `index.js` – combines all API reducers and exposes shared RTK Query middleware.
- `apis/` – RTK Query API slices (all async data fetching/mutations live here).

---

## Store & Root Reducer

### `store.js`

- Uses `configureStore` from Redux Toolkit.
- Wraps the root reducer with `redux-persist`:
  - Storage: `sessionStorage` via `redux-persist/lib/storage/session`.
  - `whitelist: ["authApi"]` – only the **RTK Query `authApi` cache** is persisted so that login state survives page reloads for the current browser session.
- Middleware:
  - Based on `getDefaultMiddleware` with:
    - `immutableCheck` configured with `warnAfter: 128`.
    - `serializableCheck` configured with:
      - `ignoredActions`: `FLUSH`, `REHYDRATE`, `PAUSE`, `PERSIST`, `PURGE`, `REGISTER`.
      - `warnAfter: 128`.
  - Concatenates all RTK Query middlewares from `appMiddlewares`.
- Calls `setupListeners(store.dispatch)` to enable RTK Query features like `refetchOnFocus` and `refetchOnReconnect`.
- Exports:
  - `store`
  - `persistor`

### `index.js`

- Imports all RTK Query API slices:
  - `authApi`
  - `sliderApi`
  - `profileApi`
  - `tournamentsApi`
  - `muqablaApi`
  - `arenaApi`
  - `updateProfileApi`
- Combines them into a single `appReducer`:

  ```js
  const appReducer = combineReducers({
    [authApi.reducerPath]: authApi.reducer,
    [sliderApi.reducerPath]: sliderApi.reducer,
    [profileApi.reducerPath]: profileApi.reducer,
    [tournamentsApi.reducerPath]: tournamentsApi.reducer,
    [muqablaApi.reducerPath]: muqablaApi.reducer,
    [arenaApi.reducerPath]: arenaApi.reducer,
    [updateProfileApi.reducerPath]: updateProfileApi.reducer,
  });
  ```

- Exports `appMiddlewares`:

  ```js
  export const appMiddlewares = [
    authApi.middleware,
    sliderApi.middleware,
    profileApi.middleware,
    tournamentsApi.middleware,
    muqablaApi.middleware,
    arenaApi.middleware,
    updateProfileApi.middleware,
  ];
  ```

- Wraps `appReducer` with a `resetEnhancer`:
  - When action type is `"userLogout"`, it resets the entire state tree by calling `rootReducer(undefined, {})`.
  - This allows global logout without complicating each individual reducer.
- **Legacy notes:**
  - There is a commented-out `auth` slice wiring (`auth: authReducer`) and some legacy re-exports – these are part of an older thunk-based auth flow and are kept only for historical reference.

---

## API Slices (`apis/`)

All async server communication should go through RTK Query API slices in this directory. Each file defines a `createApi` instance and exports auto-generated hooks.

### `apis/authApi.js`

**Purpose:** Authentication-related endpoints.

- Base URL: `SERVER_URL`.
- Endpoints:
  - `generateOtp` – `POST /student/otp-generate` with `{ phone_number }`.
  - `verifyOtp` – `POST /student/otp-verify` with `{ phone_number, otp }`.
  - `emailLogin` – `POST /student/email-login` with `{ email, password }`.
- Exported hooks:
  - `useGenerateOtpMutation`
  - `useVerifyOtpMutation`
  - `useEmailLoginMutation`

### `apis/arenaApi.js`

**Purpose:** Arena listing and details.

- Adds `Authorization: Bearer <token>` header using the token from `authApi` cache (if present).
- Endpoints:
  - `getAreanasByGradeId` – `GET /grades/:grade_id/arenas`, returns `response.data.data`.
  - `getArenaDetails` – `GET /arenas/:arena_id`, returns `response.data`.
- Exported hooks:
  - `useGetAreanasByGradeIdQuery`
  - `useGetArenaDetailsQuery`

### `apis/muqablaApi.js`

**Purpose:** Quiz / "muqabla" features (topics, quizzes, questions).

- Uses the auth token from `authApi` in headers if available.
- Endpoints:
  - `popularTopics` – `GET /topics?subject_id=...`, returns `response.data`.
  - `getQuizById` – `GET /topics/:id`, returns `response.data`.
  - `getQuizQuestions` – `GET /topics/:id/questions`, returns `response.data`.
- Exported hooks:
  - `usePopularTopicsQuery`
  - `useGetQuizByIdQuery`
  - `useGetQuizQuestionsQuery`

### `apis/profileApi.js`

**Purpose:** Initial profile completion and basic profile data.

- Adds `Authorization` header from `authApi` token when available.
- Endpoints:
  - `completeProfile` – `POST /student/profile` with first/last name, email, and password.
  - `getGradeOptions` – `GET /grades`.
  - `getProfile` – `GET /student/profile`, returns `response.data`.
- Exported hooks:
  - `useCompleteProfileMutation`
  - `useGetGradeOptionsQuery`
  - `useGetProfileQuery`
- **Duplication note:** `getGradeOptions` and `getProfile` are duplicated in `updateProfileApi`; this file is preferred for “complete profile” flows.

### `apis/sliderApi.js`

**Purpose:** Sliders for login and dashboard.

- Endpoints:
  - `getGreetingSlider` – `GET /sliders/greetings`.
  - `getHomePageSlider` – `GET /sliders/homepage`, returns `response.data.slides.data`.
- Exported hooks:
  - `useGetGreetingSliderQuery`
  - `useGetHomePageSliderQuery`

### `apis/tournamentsApi.js`

**Purpose:** Tournaments and prizes.

- Adds `Authorization` header from `authApi` when token exists.
- Endpoints:
  - `getAllTournaments` – `GET /tournaments`, returns `response.data`.
  - `getCurrentTournaments` – `GET /tournaments/current`, returns `response.data.data`.
  - `getSingleTournament` – `GET /tournaments/:id`, returns `response.data`.
  - `getSelectedTournamentLeaderboard` – `GET /tournaments/:id/leaderboard`, returns `response.data.data`.
  - `getAllPrizes` – `GET /prizes`.
- Exported hooks:
  - `useGetAllTournamentsQuery`
  - `useGetCurrentTournamentsQuery`
  - `useGetSingleTournamentQuery`
  - `useGetSelectedTournamentLeaderboardQuery`
  - `useGetAllPrizesQuery`

### `apis/updateProfileApi.js`

**Purpose:** Updating existing profile fields.

- Adds `Authorization` header from `authApi` when token exists.
- Mutations:
  - `updateName` – `POST /student/name` with `{ first_name, last_name }`.
  - `updateEmail` – `POST /student/email` with `{ email }`.
  - `updateAddress` – `POST /student/address` with `{ address }`.
  - `selectGrade` – `POST /student/grade` with `{ grade }`.
  - `updateGender` – `POST /student/gender` with `{ gender }`.
- Queries:
  - `getGradeOptions` – `GET /grades`.
  - `getProfile` – `GET /student/profile`, returns `response.data`.
- Exported hooks:
  - `useGetGradeOptionsQuery`
  - `useGetProfileQuery`
  - `useSelectGradeMutation`
  - `useUpdateNameMutation`
  - `useUpdateEmailMutation`
  - `useUpdateAddressMutation`
  - `useUpdateGenderMutation`

---

## How to Add New Redux Logic

1. **For new server endpoints:**  
   - Create or extend an RTK Query API slice in `apis/`.
   - Register the new API slice:
     - Add its reducer to `appReducer` in `index.js`.
     - Add its middleware to `appMiddlewares` in `index.js`.

2. **For new client-side-only state:**  
   - Create a slice in `slices/` using `createSlice`.
   - Add its reducer to `appReducer` in `index.js`.

3. **Avoid new `createAsyncThunk` flows** unless you specifically need manual control; prefer RTK Query for data fetching to stay consistent with the existing architecture.


