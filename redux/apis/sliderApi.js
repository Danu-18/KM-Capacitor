import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { SERVER_URL } from "../../global/env";

const base_url = SERVER_URL;

// API slice for homepage / greeting sliders.
const sliderApi = createApi({
	reducerPath: "sliderApi",
	baseQuery: fetchBaseQuery({
		baseUrl: base_url,
	}),
	endpoints(builder) {
		return {
			// GET /sliders/greetings
			// Used on login/onboarding screens to show greeting carousel.
			getGreetingSlider: builder.query({
				query: () => {
					return {
						url: "/sliders/greetings",
						method: "GET",
					};
				},
			}),

			// GET /sliders/homepage
			// Returns slides for the main dashboard slider.
			getHomePageSlider: builder.query({
				transformResponse: (response, meta, arg) =>
					response.data.slides.data,
				query: () => {
					return {
						url: "/sliders/homepage",
						method: "GET",
					};
				},
			}),
		};
	},
});

export const { useGetGreetingSliderQuery, useGetHomePageSliderQuery } =
	sliderApi;
export { sliderApi };
