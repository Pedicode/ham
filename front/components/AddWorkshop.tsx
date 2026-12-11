import Colors from "@/constants/Colors";
import { IResponsSearchUID } from "@/interface/search.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import { useAddWorkShopMutation } from "@/services/technecianApi";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import GetUsernameBySearch from "./GetUsernameBySearch";

type Props = {};

const AddWorkshop = (props: Props) => {
  const dispatch = useDispatch();
  const [fleetmangaerUsername, setFleetmangaerUsername] =
    useState<IResponsSearchUID>({
      _id: "",
      workshop: ""
    });
  const [addWorkShop, { isLoading, isSuccess, error, isError }] =
    useAddWorkShopMutation({
      fixedCacheKey: "up-key"
    });
  const onSubmit = () => {
    addWorkShop({ idw: fleetmangaerUsername._id });

    if (error) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          //@ts-expect-error
          description: error?.data?.message,
          icon: "triangle-exclamation",
          isOpen: true,
          title: "ثبت کارگاه"
        })
      );
    }
  };
  useEffect(() => {
    if (isSuccess) {
      dispatch(
        setNotification({
          buttonTitle: "بازگشت",
          color: Colors.dark.success,
          description: "درخواست شما با موفقیت ثبت شد",
          icon: "check",
          isOpen: true,
          title: "ثبت کارگاه"
        })
      );
      router.back();
    }
  }, [isSuccess]);
  return (
    <View style={styles.container}>
      <View style={{ margin: 10 }}>
        <GetUsernameBySearch
          workshop={fleetmangaerUsername.workshop || ""}
          search_title="جستجوی کارگاه"
          setUsernameRepair={setFleetmangaerUsername}
          search_desc="نام کارگاه را وارد کنید"
          type="repairmanagent"
        />
      </View>
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Button
          title={"ثبت درخواست"}
          onPress={onSubmit}
          style={{ borderRadius: 13 }}
          loader={isLoading}
        />
      </View>
    </View>
  );
};

export default AddWorkshop;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 10
  }
});
