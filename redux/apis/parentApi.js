import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVER_URL } from "../../global/env";

const base_url = SERVER_URL;

export const parentApi = createApi({
  reducerPath: "parentApi",
  baseQuery: fetchBaseQuery({
    baseUrl: base_url,
    prepareHeaders: (headers, { getState }) => {
      // Accessing token from your auth state structure
      const token =
        getState().authApi.mutations?.loginDetails?.data?.data?.access_token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // 1. Verify Username
    verifyChildUsername: builder.mutation({
      query: (body) => ({
        url: "/authenticated/parent/children/verify-username",
        method: "POST",
        body: { username: body.username },
      }),
    }),

    // 2. Register Child
    registerChild: builder.mutation({
      query: (data) => ({
        url: "/authenticated/parent/children/register-account",
        method: "POST",
        body: {
          username: data.username,
          first_name: data.first_name,
          last_name: data.last_name,
          password: data.password,
          grade_id: Number(data.grade_id),
          gender: data.gender,
        },
      }),
    }),

    // 3. Link Existing Child
    linkExistingChild: builder.mutation({
      query: (data) => ({
        url: "/authenticated/parent/children/link-existing",
        method: "POST",
        body: {
          student_username: data.student_username,
        },
      }),
    }),

    // ✅ 4. Get Linked Children (NEW)
    getLinkedChildren: builder.query({
      query: () => ({
        url: "/authenticated/parent/children",
        method: "GET",
      }),
    }),
  }),
});

export const {
  useVerifyChildUsernameMutation,
  useRegisterChildMutation,
  useLinkExistingChildMutation,
  useGetLinkedChildrenQuery, // Export the new hook
} = parentApi;