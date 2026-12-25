import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { userLoggedIn } from "../auth/authSlice";

export const apiSlice = createApi({
	reducerPath: "api",
	baseQuery: fetchBaseQuery({
		baseUrl: process.env.NEXT_PUBLIC_SERVER_URI,
	}),
	endpoints: (builder) => ({
		refreshToken: builder.query({
			query: (data) => ({
				url: "refresh",
				method: "GET",
				credentials: "include" as const,
			}),
		}),
		loadUser: builder.query({
			query: (data) => ({
				url: "me",
				method: "GET",
				credentials: "include" as const,
			}),
			async onQueryStarted(arg, { queryFulfilled, dispatch }) {
				try {
					const result = await queryFulfilled;
					dispatch(
						userLoggedIn({
							accessToken: result.data.accessToken,
							user: result.data.user,
						})
					);
				} catch (error: any) {
					// User is not logged in; ignore to avoid Turbopack dev error overlay
				}
			},
		}),
	}),
});

export const { useRefreshTokenQuery, useLoadUserQuery } = apiSlice;
