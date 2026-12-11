import { resetProfile } from "@/redux/slices/profile.slice";
import { useSingoutMutation } from "@/services/commonApi";
import storageUtil from "@/ui/storage";
import { useRouter } from "expo-router"; // or "next/router" for web
import { useEffect } from "react";
import { useDispatch } from "react-redux";
export const useSignoutHandler = () => {
  const clearAllStorage = () => {
    const keys = ["token", "refreshToken"];
    return Promise.all(keys.map((key) => storageUtil.removeItem(key)));
  };
  const clear = async () => {
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration) {
      const subscription = await registration.pushManager.getSubscription();
      if (subscription) {
        await subscription.unsubscribe();
      }
    }
    clearAllStorage();
    // await storageUtil.removeItem("token");
    // await storageUtil.removeItem("refreshToken");
  };
  const dispatch = useDispatch();
  const router = useRouter();
  const [signout, { isLoading, reset, isSuccess }] = useSingoutMutation({
    fixedCacheKey: "signout"
  });
  const handleSignout = async () => {
    dispatch(resetProfile());
    await signout().unwrap();
    clear();
  };
  const done = async () => {
    dispatch(resetProfile());
    // await clearAllStorage();
    await router.replace("/");
  };
  useEffect(() => {
    if (isSuccess) {
      reset();
      done();
    }
  }, [isSuccess]);
  return {
    handleSignout,
    isLoading,
    clearAllStorage,
    signout
  };
};
