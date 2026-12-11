import { resetProfile } from "@/redux/slices/profile.slice";
import storageUtil from "@/ui/storage";

import { useAutoSinginMutation } from "@/services/authApi";
import { useRouter } from "expo-router";
import { useDispatch } from "react-redux";
import { useSignoutHandler } from "./useSignout";

export const useAutoSigninHandler = () => {
  const [autoSingin] = useAutoSinginMutation({ fixedCacheKey: "autoSingin" });
  const dispatch = useDispatch();
  const router = useRouter();
  const { handleSignout } = useSignoutHandler();
  const autoHandleSignin = async (uid: string) => {
    try {
      const item = { uid };

      handleSignout();
      dispatch(resetProfile());

      await autoSingin(item)
        .unwrap()
        .then(async (res) => {
          await storageToken(res.accessToken, res.refreshToken).then(() => {
            router.replace("https://office.hamfix.ir/initial");
          });
        });
    } catch (error) {
      console.error("Auto Sign-in failed", error);
    }
  };

  const storageToken = async (accessToken: string, refreshToken: string) => {
    await storageUtil.setItem("refreshToken", refreshToken);
    await storageUtil.setItem("token", accessToken);
  };

  return { autoHandleSignin };
};
