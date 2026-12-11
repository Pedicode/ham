import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import {
  Activiation,
  IReapirItemRequest,
  IRequestRepairUpdate,
  TypeUser
} from "@/interface/repair_item.interface";
import { IResponsSearchUID } from "@/interface/search.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import { useAddRequestUpdateMutation } from "@/services/fleetApi";
import { useGetReapirItemQuery } from "@/services/repairItemApi";
import { getRTLStyle } from "@/ui/rtl";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, Platform, StyleSheet, View } from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Button from "./Buttom";
import GetUsernameBySearch from "./GetUsernameBySearch";
import ItemAddRequest from "./ItemAddRequest";
import Label from "./Label";

type Props = {
  userRequest: TypeUser;
  idr?: string;
};

const AddRequestFleet = ({ userRequest, idr }: Props) => {
  const [status, setStatus] = useState(Activiation.ACTIVE);
  const [usernameRepair, setUsernameRepair] = useState<IResponsSearchUID>({
    _id: "",
    workshop: ""
  });
  const { data } = useGetReapirItemQuery();
  const [addRequestUpdate, { isSuccess, isLoading, error }] =
    useAddRequestUpdateMutation();
  const dispatch = useDispatch();
  const [dataForm, setDataForm] = useState<IReapirItemRequest>({
    items: []
  });
  const onSubmit = () => {
    if (idr) {
      if (dataForm.items.length === 0) {
        dispatch(
          setNotification({
            buttonTitle: "",
            color: Colors.dark.error_icon,
            description: "لطفا یکی از موارد  را پر کنید",
            icon: "triangle-exclamation",
            isOpen: true,
            title: "درخواست تعمیرات"
          })
        );
        return null;
      }
      const data: IRequestRepairUpdate = {
        idr,
        request: dataForm.items.map(({ id, ...rest }) => rest)
      };

      addRequestUpdate(data);
    }
  };

  useEffect(() => {
    if (usernameRepair)
      setDataForm((res) => ({ ...res, usernameReapir: usernameRepair._id }));
  }, [usernameRepair]);

  useEffect(() => {
    if (isSuccess) {
      router.back();
    }
  }, [isSuccess]);
  return (
    <View style={styles.container}>
      {!idr && (
        <View style={styles.group}>
          <Label lable="*شناسه تعمیرگاه" type="caption" />
          <GetUsernameBySearch
            workshop={usernameRepair.workshop || ""}
            search_title="جستجوی تعمیرگاه"
            setUsernameRepair={setUsernameRepair}
            search_desc="نام تعمیرگاه را وارد کنید"
            type="repairmanagent"
          />
        </View>
      )}

      <View
        style={{
          height: Platform.OS === "web" ? 350 : Size.mobile.height / 2,
          borderTopColor: Colors.dark.button_border,
          borderTopWidth: 2,
          marginTop: 10
        }}
      >
        <ItemAddRequest
          title="چکاپ کلی"
          id="-1"
          setDataForm={setDataForm}
          userRequest={userRequest}
          status={status}
        />
        <FlatList
          data={data}
          keyExtractor={(item) => item._id.toString()}
          contentContainerStyle={{
            paddingBottom: 30
          }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => {
            return (
              <ItemAddRequest
                title={item.name}
                id={item._id}
                setDataForm={setDataForm}
                userRequest={userRequest}
                status={status}
              />
            );
          }}
        />
      </View>
      <Animated.View
        style={{
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          paddingVertical: 10
        }}
        entering={FadeInUp.duration(700).easing(Easing.ease)}
      >
        <Button
          title={"ثبت درخواست"}
          onPress={onSubmit}
          style={{
            borderRadius: 13
          }}
          loader={isLoading}
        />
      </Animated.View>
    </View>
  );
};

export default AddRequestFleet;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: "space-between",
    overflow: "hidden",
    maxHeight: Size.mobile.height
  },
  group: {
    ...getRTLStyle()
  },
  user: {
    flexDirection: "row"
  },
  qr: {
    width: 70,
    backgroundColor: Colors.dark.back_strong_gray,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5
  }
});
