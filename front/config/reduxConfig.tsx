import { setCredentials } from "@/redux/slices/authSlice";
import { RootState } from "@/redux/store";
import storageUtil from "@/ui/storage";
import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { API } from "./api";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  }
});

export const baseQueryWithReauth = async (
  args: any,
  api: any,
  extraOptions: any
) => {
  let result = await rawBaseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 401) {
    // توکن جدید بخون از storage چون ممکنه هنوز وارد Redux نشده باشه
    let refreshToken = (api.getState() as RootState).auth.refreshToken;
    if (!refreshToken) {
      refreshToken = await storageUtil.getItem("refreshToken");
    }

    if (refreshToken) {
      const refreshResult: any = await rawBaseQuery(
        {
          url: "auth/refresh-token",
          method: "POST",
          body: { refreshToken }
        },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        const { accessToken, refreshToken } = refreshResult.data;

        api.dispatch(
          setCredentials({
            accessToken,
            refreshToken
          })
        );

        await storageUtil.setItem("token", accessToken);
        await storageUtil.setItem("refreshToken", refreshToken);

        // حالا دوباره درخواست اصلی رو با توکن جدید ارسال کن
        result = await rawBaseQuery(args, api, extraOptions);
      }
    }
  }

  return result;
};
