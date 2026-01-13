/**
 * Muqabla API Slice - Quiz/Topic Functionality
 *
 * RTK Query Pattern:
 * ==================
 *
 * This API slice handles all quiz-related operations:
 * - Fetching popular topics
 * - Getting quiz details by ID
 * - Fetching quiz questions
 *
 * All endpoints require authentication (token added automatically).
 *
 * USAGE EXAMPLE:
 * ==============
 *
 * // In a component:
 * const { data, isLoading } = usePopularTopicsQuery("8");
 *
 * // RTK Query automatically:
 * // 1. Checks cache for "popularTopics('8')"
 * // 2. Returns cached data if available (instant)
 * // 3. Fetches from API if not cached
 * // 4. Caches response for future use
 * // 5. Component re-renders when data arrives
 */

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVER_URL } from "../../global/env";

const base_url = SERVER_URL;

// API slice for quiz / "muqabla" functionality (topics, quizzes, questions).
// All endpoints here require an auth token from `authApi`.
const muqablaApi = createApi({
  reducerPath: "muqablaApi",

  // ============================================
  // Base Query Configuration
  // ============================================
  baseQuery: fetchBaseQuery({
    baseUrl: base_url,

    // ============================================
    // Prepare Headers (Auth Token)
    // ============================================
    // Automatically adds Authorization header to all requests
    // Retrieves token from Redux store (authApi slice)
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
  // API Endpoints
  // ============================================
  endpoints: (builder) => ({
    // ============================================
    // GET /authenticated/topics
    // ============================================
    // Fetches list of popular topics/quizzes
    //
    // USAGE:
    // const { data } = usePopularTopicsQuery("8");
    //
    // CACHING:
    // - Cache key includes the parameter: "popularTopics('8')"
    // - Different parameters = different cache entries
    // - Data persists until cache invalidated
    //
    popularTopics: builder.query({
      // Transform API response to extract data array
      transformResponse: (response) => response.data,

      // Build API request
      // Note: arena_id parameter is accepted but not used in URL
      // (Backend handles filtering internally)
      query: (arena_id) => ({
        url: `/authenticated/topics`,
        method: "GET",
      }),
    }),

    // Fetches list of popular topics/Videos
    popularTopicsVideos: builder.query({
      // Transform API response to extract data array
      transformResponse: (response) => response.data,

      // Build API request
      // Note: arena_id parameter is accepted but not used in URL
      // (Backend handles filtering internally)
      query: (topicId) => ({
        url: `/authenticated/topics/${topicId}/videos`,
        method: "GET",
      }),
    }),

    // ============================================
    // GET /authenticated/topics/:id
    // ============================================
    // Fetches details for a specific quiz/topic
    //
    // USAGE:
    // const { data } = useGetQuizByIdQuery(quizId, {
    //   skip: !quizId  // Conditional fetch
    // });
    //
    // CACHING:
    // - Each quizId gets its own cache entry
    // - Cache key: "getQuizById(quizId)"
    //
    getQuizById: builder.query({
      transformResponse: (response) => response.data,
      query: (quizId) => ({
        url: `/authenticated/topics/${quizId}`,
        method: "GET",
      }),
    }),

    // ============================================
    // GET /authenticated/topics/:id/questions
    // ============================================
    // Fetches all questions for a specific quiz
    //
    // USAGE:
    // const { data: questions } = useGetQuizQuestionsQuery(quizId, {
    //   skip: !startQuiz  // Only fetch when quiz starts
    // });
    //
    // IMPORTANT:
    // - Only fetch when needed (e.g., when user starts quiz)
    // - Use skip option to prevent unnecessary API calls
    //
    getQuizQuestions: builder.query({
      transformResponse: (response) => response.data,
      query: (quizId) => ({
        url: `/authenticated/topics/${quizId}/questions`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  usePopularTopicsQuery,
  useGetQuizByIdQuery,
  useGetQuizQuestionsQuery,
  usePopularTopicsVideosQuery,
} = muqablaApi;

export { muqablaApi };
