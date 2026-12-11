import { setCredentials } from "@/redux/slices/authSlice";
import { useGetUrlQuery } from "@/services/commonApi";
import { useGetProfileQuery } from "@/services/profileApi";
import storageUtil from "@/ui/storage";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";

export const useSigninHandler = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [isTokenReady, setIsTokenReady] = useState(false);

  const {
    data: profile,
    isSuccess,
    isError
  } = useGetProfileQuery(undefined, {
    skip: !isTokenReady
  });
  const {
    data: getUrl,
    isSuccess: isSuccessUrl,
    isError: isErrorUrl
  } = useGetUrlQuery(undefined, {
    skip: !isTokenReady
  });

  const handleSignin = useCallback(async () => {
    const token = await storageUtil.getItem("token");
    const refreshToken = await storageUtil.getItem("refreshToken");

    if (!token || !refreshToken) {
      router.replace("/(auth)");
      return;
    }

    dispatch(setCredentials({ accessToken: token, refreshToken }));
    setIsTokenReady(true); // الان می‌تونه کوئری بزنه
  }, [dispatch, router]);

  useEffect(() => {
    handleSignin();
  }, [handleSignin]);

  useEffect(() => {
    if (!isTokenReady) return;

    if (isSuccess && isSuccessUrl) {
      router.replace(getUrl.uri);
    } else if (isError || isErrorUrl) {
      router.replace("/(auth)");
    }
  }, [isSuccess, isError, isSuccessUrl, isErrorUrl, router, isTokenReady]);

  return { handleSignin };
};
