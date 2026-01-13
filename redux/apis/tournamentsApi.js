/**
 * Tournaments API Slice - Tournament and Prize Management
 *
 * RTK Query Configuration:
 * =========================
 *
 * This API slice handles:
 * - Fetching all tournaments
 * - Getting current active tournaments
 * - Fetching single tournament details
 * - Getting tournament leaderboards
 * - Fetching prizes
 *
 * All endpoints are authenticated (token added automatically).
 *
 * DATA FLOW:
 * ==========
 *
 * Component → useGetCurrentTournamentsQuery()
 *   → RTK Query checks cache
 *   → If cached: returns immediately
 *   → If not cached: makes API request
 *   → Transforms response (extracts nested data)
 *   → Caches result
 *   → Component receives { data, isLoading, error }
 *   → Component re-renders with data
 */

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVER_URL } from "../../global/env";

const base_url = SERVER_URL;

// API slice for tournaments and prizes.
const tournamentsApi = createApi({
	reducerPath: "tournamentsApi",

	// ============================================
	// Base Query Configuration
	// ============================================
	baseQuery: fetchBaseQuery({
		baseUrl: base_url,

		// ============================================
		// Prepare Headers (Auth Token)
		// ============================================
		// Automatically injects auth token from Redux store
		// Runs before every API request in this slice
		prepareHeaders: (headers, { getState }) => {
			const token =
				getState().authApi?.mutations?.loginDetails?.data?.data
					?.access_token;
			if (token) {
				headers.set("Authorization", `Bearer ${token}`);
			}
			return headers;
		},
	}),

	// ============================================
	// API Endpoints
	// ============================================
	endpoints(builder) {
		return {
			// ============================================
			// GET /tournaments
			// ============================================
			// Fetches all tournaments
			//
			// USAGE:
			// const { data } = useGetAllTournamentsQuery();
			//
			getAllTournaments: builder.query({
				// Extract nested data from API response
				transformResponse: (response, meta, arg) => response.data,
				query: () => {
					return {
						url: "/tournaments",
						method: "GET",
					};
				},
			}),

			// ============================================
			// GET /tournaments/current
			// ============================================
			// Fetches currently active tournaments
			//
			// USAGE (in dashboard):
			// const { data, isFetching } = useGetCurrentTournamentsQuery();
			//
			// CACHING:
			// - Cache key: "getCurrentTournaments()"
			// - No parameters = single cache entry
			// - Used on dashboard for main tournament display
			//
			getCurrentTournaments: builder.query({
				// Extract nested data: response.data.data
				transformResponse: (response, meta, arg) => response.data.data,
				query: () => {
					return {
						url: "/tournaments/current",
						method: "GET",
					};
				},
			}),

			// ============================================
			// GET /tournaments/:id
			// ============================================
			// Fetches details for a specific tournament
			//
			// USAGE:
			// const { data } = useGetSingleTournamentQuery(tournamentId, {
			//   skip: !tournamentId  // Conditional fetch
			// });
			//
			getSingleTournament: builder.query({
				transformResponse: (response, meta, arg) => response.data,
				query: (tournamentId) => {
					return {
						url: `/tournaments/${tournamentId}`,
						method: "GET",
					};
				},
			}),

			// ============================================
			// GET /tournaments/:id/leaderboard
			// ============================================
			// Fetches leaderboard for a specific tournament
			//
			// USAGE:
			// const { data } = useGetSelectedTournamentLeaderboardQuery(tournament);
			//
			getSelectedTournamentLeaderboard: builder.query({
				// Extract nested data: response.data.data
				transformResponse: (response, meta, arg) => response.data.data,
				query: (tournament) => {
					return {
						url: `/tournaments/${tournament.id}/leaderboard`,
						method: "GET",
					};
				},
			}),

			// ============================================
			// GET /prizes
			// ============================================
			// Fetches all available prizes
			//
			// USAGE:
			// const { data } = useGetAllPrizesQuery();
			//
			getAllPrizes: builder.query({
				query: () => {
					return {
						url: "/prizes",
						method: "GET",
					};
				},
			}),
		};
	},
});

export const {
	useGetAllTournamentsQuery,
	useGetCurrentTournamentsQuery,
	useGetSingleTournamentQuery,
	useGetSelectedTournamentLeaderboardQuery,
	useGetAllPrizesQuery,
} = tournamentsApi;
export { tournamentsApi };
