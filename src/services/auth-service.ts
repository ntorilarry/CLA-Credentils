import { baseQueryWithReauth } from "@/core/auth-interceptor";
import { LoginRequest } from "@/models/request/auth-request";
import { LoginResponse } from "@/models/response/auth-response";
import { createApi } from "@reduxjs/toolkit/query/react";

export const authService = createApi({
  reducerPath: "authService",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Auth"],
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: "/login",
        method: "POST",
        body: body,
      }),
      invalidatesTags: ["Auth"],
    }),

    logout: build.mutation<unknown, void>({
      query: () => ({
        url: "/logout",
        method: "DELETE",
      }),
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const { useLoginMutation, useLogoutMutation } = authService;
