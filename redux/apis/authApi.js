import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVER_URL } from "../../global/env";
import { isNative } from "../../src/utils/capacitor";

const base_url = SERVER_URL;

const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: base_url,
    // Configure fetch for Capacitor compatibility
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      headers.set('Accept', 'application/json');
      return headers;
    },
  }),
  endpoints(builder) {
    return {
      // CHECK USER REGISTERED
      login: builder.mutation({
        query: (payload) => ({
          url: "/unauthenticated/login",
          method: "POST",
          body: {
            identifier: payload.identifier,
            otp: payload.otp || "",
            password: payload.password || "",
          },
        }),
      }),

      // SEND OTP (when user exists)
      generateOtp: builder.mutation({
        query: (auth) => ({
          url: "/unauthenticated/otp-generate",
          method: "POST",
          body: {
            phone_number: auth.phone,
          },
        }),
      }),

      // VERIFY OTP REGISTER
      verifyOtp: builder.mutation({
        query: (auth) => {
          return {
            url: "/unauthenticated/verify-otp-register",
            body: {
              phone_number: auth.phone,
              otp: auth.otp,
              role: auth.role,
            },
            method: "POST",
          };
        },
      }),

      // VERIFY OTP LOGIN
      verifyOtpLogin: builder.mutation({
        query: (auth) => ({
          url: "/student/otp-verify",
          method: "POST",
          body: {
            phone_number: auth.phone,
            otp: auth.otp,
          },
        }),
      }),

      // EMAIL LOGIN
      emailLogin: builder.mutation({
        query: (auth) => ({
          url: "/student/email-login",
          method: "POST",
          body: {
            email: auth.email,
            // password: auth.password,
          },
        }),
      }),
    };
  },
});

export const {
  useLoginMutation,
  useGenerateOtpMutation,
  useVerifyOtpMutation,
  useVerifyOtpLoginMutation,
  useEmailLoginMutation,
} = authApi;

export { authApi };
