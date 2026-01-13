import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVER_URL } from "../../global/env";

const base_url = SERVER_URL;

// API slice for **initial profile completion** and basic profile data.
// NOTE: `updateProfileApi` also exposes `getGradeOptions` and `getProfile`.
// Those endpoints are effectively duplicates, kept for backwards compatibility
// with older screens. Prefer using this slice for "complete profile" flows.
const profileApi = createApi({
  reducerPath: "profileApi",
  baseQuery: fetchBaseQuery({
    baseUrl: base_url,
    prepareHeaders: (headers, { getState }) => {
      const token =
        getState().authApi.mutations?.loginDetails?.data?.data?.access_token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints(builder) {
    return {
      // POST /student/profile
      // Used when the user is completing their profile for the first time.
      completeProfile: builder.mutation({
        query: (profile) => {
          return {
            url: "/authenticated/complete-profile",
            method: "POST",
            body: {
              // Text Fields
              first_name: profile.first_name,
              last_name: profile.last_name,
              email: profile.email,
              username: profile.username,
              address: profile.address,
              gender: profile.gender,
              password: profile.password,
              password_confirmation: profile.password,
              country: profile.country,
              city: profile.city,
              grade_id: Number(profile.grade_id),
              subject_id: Number(profile.subject_id),

              is_primary_contact: true,
            },
          };
        },
      }),
      // GET /grades
      // Duplicated in `updateProfileApi` as well; this one is used
      // by the complete-profile flow.
      getGradeOptions: builder.query({
        query: () => {
          return {
            url: "/grades",
            method: "GET",
          };
        },
      }),

      // GET /student/profile
      // Fetches the current student's profile data.
      getProfile: builder.query({
        transformResponse: (response, meta, arg) => response.data,

        query: () => {
          return {
            url: "/authenticated/profile",
            method: "GET",
          };
        },
      }),
    };
  },
});

export const {
  useCompleteProfileMutation,
  useGetGradeOptionsQuery,
  useGetProfileQuery,
} = profileApi;
export { profileApi };
