import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVER_URL } from "../../global/env";

const base_url = SERVER_URL;

// API slice for **updating** existing profile fields (name, email, address, etc.).
// NOTE: `getGradeOptions` and `getProfile` are duplicated from `profileApi` –
// they are kept here so profile-related pages can depend on a single slice,
// but you should avoid adding more duplicates going forward.
const updateProfileApi = createApi({
  reducerPath: "updateProfileApi",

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
      // REDUNDANT (commented): initial version updated a single `name` string.
      // This was later replaced by `first_name` + `last_name` to match backend.
      // updateName: builder.mutation({
      //   query: ({ name }) => ({
      //     url: "/student/name",
      //     method: "POST",
      //     body: { name },
      //   }),
      // }),

      // POST /student/name
      // Updates first and last name for the current student.
      updateName: builder.mutation({
        query: ({ first_name, last_name }) => ({
          url: "/student/name",
          method: "POST",
          body: { first_name, last_name },
        }),
      }),

      // POST /student/email
      // Updates the student's email.
      updateEmail: builder.mutation({
        query: ({ email }) => ({
          url: "/student/email",
          method: "POST",
          body: { email },
        }),
      }),

      // POST /student/address
      // Updates the student's address.
      updateAddress: builder.mutation({
        query: ({ address }) => ({
          url: "/student/address",
          method: "POST",
          body: { address },
        }),
      }),

      // POST /student/grade
      // Selects/changes the student's grade.
      selectGrade: builder.mutation({
        query: ({ grade }) => ({
          url: "/student/grade",
          method: "POST",
          body: { grade },
        }),
      }),

      // REDUNDANT (commented): older version accepted a primitive `gender` arg.
      // New version expects an object for consistency with other mutations.
      // updateGender: builder.mutation({
      //   query: (gender) => ({
      //     url: "/student/gender",
      //     method: "POST",
      //     body: { gender },
      //   }),
      // }),

      // POST /student/gender
      // Updates the student's gender.
      updateGender: builder.mutation({
        query: ({ gender }) => ({
          url: "/student/gender",
          method: "POST",
          body: { gender },
        }),
      }),

      // GET /grades
      // Duplicates `profileApi.getGradeOptions`; used by profile edit page.
      getGradeOptions: builder.query({
        query: () => {
          return {
            url: "/grades",
            method: "GET",
          };
        },
      }),

      // GET /student/profile
      // Duplicates `profileApi.getProfile`; used by profile edit page.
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
  useGetGradeOptionsQuery,
  useGetProfileQuery,
  useSelectGradeMutation,
  useUpdateNameMutation,
  useUpdateEmailMutation,
  useUpdateAddressMutation,
  useUpdateGenderMutation,
} = updateProfileApi;
export { updateProfileApi };
