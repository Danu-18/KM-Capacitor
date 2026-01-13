/**
 * Arena API Slice - RTK Query Configuration
 *
 * HOW RTK QUERY WORKS:
 * ====================
 *
 * 1. createApi() creates an API slice with:
 *    - baseQuery: Base configuration for all requests
 *    - endpoints: Individual API endpoints
 *
 * 2. Each endpoint automatically:
 *    - Generates React hooks (useGetAreanasByGradeIdQuery)
 *    - Caches responses by query parameters
 *    - Provides loading/error states
 *    - Handles refetching and cache invalidation
 *
 * 3. prepareHeaders():
 *    - Runs before every request
 *    - Adds auth token from Redux store
 *    - Ensures authenticated requests
 *
 * 4. transformResponse():
 *    - Transforms API response before caching
 *    - Extracts nested data structure
 *    - Returns clean data to components
 *
 * USAGE IN COMPONENTS:
 * ===================
 *
 * const { data, isLoading, error } = useGetAreanasByGradeIdQuery(gradeId, {
 *   skip: !gradeId  // Conditional fetching
 * });
 *
 * - 'data' is undefined initially, then populated when API responds
 * - Use || [] fallback: dataList={data || []}
 * - Pass loading state to components: loading={isLoading}
 */

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVER_URL } from "../../global/env";

const base_url = SERVER_URL;

// API slice for arena resources (lists & details).
const arenaApi = createApi({
  reducerPath: "arenaApi",

  // ============================================
  // Base Query Configuration
  // ============================================
  // This runs for ALL endpoints in this API slice
  baseQuery: fetchBaseQuery({
    baseUrl: base_url,

    // ============================================
    // Prepare Headers (Auth Token Injection)
    // ============================================
    // Runs before every API request
    // - Retrieves auth token from Redux store
    // - Adds Authorization header if token exists
    // - Ensures all requests are authenticated
    prepareHeaders: (headers, { getState }) => {
      const token =
        getState().authApi?.mutations?.loginDetails?.data?.data?.access_token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),

  // ============================================
  // API Endpoints Definition
  // ============================================
  endpoints(builder) {
    return {
      // ============================================
      // GET /authenticated/arenas
      // ============================================
      // Fetches list of arenas (filtered by grade on backend)
      //
      // HOW IT WORKS:
      // 1. Component calls: useGetAreanasByGradeIdQuery(gradeId)
      // 2. RTK Query checks cache for this gradeId
      // 3. If cached, returns immediately (no API call)
      // 4. If not cached, makes API request
      // 5. Response is transformed and cached
      // 6. Component receives { data, isLoading, error }
      //
      // CACHING:
      // - Each gradeId gets its own cache entry
      // - Cache key: "getAreanasByGradeId(gradeId)"
      // - Cache persists until invalidated or component unmounts
      //

    getAreanasByGradeId: builder.query({
      transformResponse: (response, meta, arg) => {
        const allArenas = response.data.data || [];
        
        // 'arg' is the grade_id we passed to the hook.
        // If we requested a specific grade, filter the list to match it.
        if (arg) {
          return allArenas.filter((arena) => {
            // Check if arena matches the grade_id (handling both string/number types)
            // We check both 'grade_id' (flat) and 'grade.id' (nested) just to be safe
            return (
              Number(arena.grade_id) === Number(arg) || 
              Number(arena.grade?.id) === Number(arg)
            );
          });
        }
        
        return allArenas;
      },

      // Keep sending the param to the server (in case they fix the backend later)
      query: (grade_id) => {
        return {
          url: `/authenticated/arenas?grade_id=${grade_id}`,
          method: "GET",
        };
      },
    }),

// ... rest of the file
      // ============================================
      // GET /authenticated/topics?arena_id={id}
      // ============================================
      // Fetches topics/details for a specific arena
      //
      // USAGE:
      // const { data } = useGetArenaDetailsQuery(arenaId, {
      //   skip: !arenaId  // Don't fetch if no arenaId
      // });
      //
      getArenaDetails: builder.query({
        // Transform response to extract data
        transformResponse: (response, meta, arg) => response.data,

        // Build API request with arena_id query parameter
        query: (arena_id) => {
          return {
            url: `/authenticated/topics?arena_id=${arena_id}`,
            method: "GET",
          };
        },
      }),
    };
  },
});

export const { useGetAreanasByGradeIdQuery, useGetArenaDetailsQuery } =
  arenaApi;

export { arenaApi };
