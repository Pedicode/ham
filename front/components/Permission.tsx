import { useSignoutHandler } from "@/hooks/useSignout";
import { RootState } from "@/redux/store";
import { usePermissionInitialMutation } from "@/services/commonApi";
import { useGetProfileQuery } from "@/services/profileApi";
import { isFetchBaseQueryError } from "@/ui/error";
import { router, usePathname } from "expo-router";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";

type Props = {
  children: React.ReactNode;
};

const Permission = ({ children }: Props) => {
  const skip = useSelector((state: RootState) => !state.auth.accessToken);

  const { data, isSuccess, isError, error } = useGetProfileQuery(undefined, {
    skip
  });
  const [
    permissionInitial,
    {
      data: pathchek,
      isSuccess: isPermissionInitialSuccess,
      isError: isPermissionInitialError,
      error: isPermissionInitialErrorData
    }
  ] = usePermissionInitialMutation();

  const pathname = usePathname();
  const { handleSignout } = useSignoutHandler();
  useEffect(() => {
    if (isSuccess && data) {
      if (pathname) {
        permissionInitial({ path: pathname });
      }
    } else if (data) {
      if (isFetchBaseQueryError(error)) {
        if (error?.status === 401) {
          handleSignout();
        }
      }
    }
  }, [isSuccess]);

  useEffect(() => {
    if (isPermissionInitialSuccess) {
      if (!pathchek) {
        router.push("/nopermission");
      }
    }
  }, [isPermissionInitialSuccess]);

  return <>{children}</>;
};

export default Permission;
