import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVER_URL } from "../../global/env";

const base_url = SERVER_URL;

export const platformApi = createApi({
	reducerPath: "platformApi",
	baseQuery: fetchBaseQuery({
		baseUrl: base_url,
		prepareHeaders: (headers, { getState }) => {
			// Retrieve token from the correct location in the store
			const token =
				getState().authApi?.mutations?.loginDetails?.data?.data
					?.access_token;

			if (token) {
				headers.set("Authorization", `Bearer ${token}`);
			}

			return headers;
		},
	}),
	endpoints: (builder) => ({
		getPlatformMeta: builder.query({
			query: () => ({
				url: "/authenticated/platform-meta",
				method: "GET",
			}),
			keepUnusedDataFor: 3600, // Cache for 1 hour
		}),
	}),
});

export const { useGetPlatformMetaQuery } = platformApi;
