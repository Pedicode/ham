import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import {
  Activiation,
  IReapirItemRequest,
  TypeUser
} from "@/interface/repair_item.interface";
import { IResponsSearchUID } from "@/interface/search.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import { RootState } from "@/redux/store";
import { useGetReapirItemQuery } from "@/services/repairItemApi";
import { useAddRequestDriverMutation } from "@/services/requestRepairDriverApi";
import { getRTLStyle } from "@/ui/rtl";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";
import Button from "./Buttom";
import PersianDatePicker from "./DataPicker";
import GetUsernameBySearch from "./GetUsernameBySearch";
import ItemAddRequest from "./ItemAddRequest";
import Label from "./Label";

type Props = {
  userRequest: TypeUser;
};

const AddRequest = ({ userRequest }: Props) => {
  const machine = useSelector((state: RootState) => state.oneMashine);
  const [status, setStatus] = useState(
    machine.owner ? Activiation.ACTIVE : Activiation.UNKNOWN
  );
  const [selectedDate, setSelectedDate] = useState("");

  const [disable, setDisable] = useState(false);
  const [usernameRepair, setUsernameRepair] = useState<IResponsSearchUID>({
    _id: "",
    workshop: ""
  });
  const { data } = useGetReapirItemQuery();
  const [AddRequest, { isSuccess, isLoading }] = useAddRequestDriverMutation();
  const dispatch = useDispatch();
  const [dataForm, setDataForm] = useState<IReapirItemRequest>({
    items: []
  });

  const onSubmit = () => {
    if (machine.owner && !dataForm.usernameReapir) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفاتعمیرگاه را انتخاب کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "درخواست تعمیرات"
        })
      );
      return null;
    }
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
    const sendData: any = {
      machineID: machine._id,
      requestRepairList: dataForm.items,
      dateAction: { sendToRepairAt: selectedDate }
    };
    dataForm.usernameReapir &&
      (sendData.repairManagerId = dataForm.usernameReapir);
    AddRequest(sendData);
  };

  useEffect(() => {
    if (usernameRepair) {
      setDataForm((res) => ({ ...res, usernameReapir: usernameRepair._id }));
    }
  }, [usernameRepair]);

  useEffect(() => {
    isSuccess && router.back();
  }, [isSuccess]);
  return (
    <View style={styles.container}>
      {machine.owner ? (
        <View style={styles.group}>
          <Label lable="*شناسه تعمیرگاه" type="caption" />
          <GetUsernameBySearch
            workshop={usernameRepair.workshop || ""}
            search_title="جستجوی تعمیرگاه"
            setUsernameRepair={setUsernameRepair}
            search_desc="نام تعمیرگاه را وارد کنید"
            type="repairmanagent"
          />
          <Label lable="*تاریخ ارسال" type="caption" />
          <PersianDatePicker
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
          />
        </View>
      ) : (
        <View style={styles.group}>
          <Label lable="نام نهاد / سازمان مربوطه" type="subheader" />
          <Label
            lable={machine.fleetmanager?.workshop}
            type="caption"
            stl={{ color: Colors.dark.button }}
          />
        </View>
      )}

      <ItemAddRequest
        title="چکاپ کلی"
        id="-1"
        setDataForm={setDataForm}
        userRequest={userRequest}
        status={status}
        setDisable={setDisable}
      />

      <FlatList
        data={data}
        keyExtractor={(item) => item._id.toString()}
        contentContainerStyle={{
          paddingBottom: 1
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
              disabled={disable}
            />
          );
        }}
      />

      <Animated.View
        style={{
          justifyContent: "center",
          alignItems: "center",
          width: "100%"
        }}
        entering={FadeInUp.duration(700).easing(Easing.ease)}
      >
        <Button
          title={"ثبت درخواست"}
          onPress={onSubmit}
          style={{
            width: "100%",
            borderRadius: 13
          }}
          loader={isLoading}
        />
      </Animated.View>
    </View>
  );
};

export default AddRequest;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: "space-between",
    overflow: "hidden",
    maxHeight: Size.mobile.height
  },
  group: {
    ...getRTLStyle(),
    gap: 5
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
