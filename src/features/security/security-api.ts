import { baseApi } from "@/features/api/base-api";

export const securityApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    changePassword: builder.mutation<
      { ok: boolean },
      { currentPassword: string; newPassword: string }
    >({
      query: (body) => ({ url: "/security/password", method: "POST", body }),
    }),
    changePin: builder.mutation<
      { ok: boolean },
      { currentPassword: string; newPin: string }
    >({
      query: (body) => ({ url: "/security/pin", method: "POST", body }),
    }),
  }),
});

export const { useChangePasswordMutation, useChangePinMutation } = securityApi;
