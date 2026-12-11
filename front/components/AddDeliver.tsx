import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { RepairItem } from "@/interface/request.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { RootState } from "@/redux/store";
import { useDliveryFormDriverMutation } from "@/services/driverApi";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Switch,
  useWindowDimensions,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Button from "./Buttom";
import DeliveryItemForm from "./DeliveryItemForm";
import Input from "./Input";
import Label from "./Label";

type Props = {
  idr: string;
};
export interface DeliveryItemRespose {
  listAcceptItemRepaired: {
    idReqpaird: string;
    accept: boolean;
    sescription: string;
  }[];
}
const AddDeliver = ({ idr }: Props) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
    getFieldState
  } = useForm({
    defaultValues: {
      nameOther: "",
      kilometer: ""
    }
  });
  const requestList: RepairItem[] = useSelector(
    (state: RootState) => state.requestList
  );
  const { height } = useWindowDimensions();
  const dispatch = useDispatch();
  const [select, setSelect] = useState(false);
  const [listAcceptItemRepaired, setListAcceptItemRepaired] =
    useState<DeliveryItemRespose>({
      listAcceptItemRepaired: []
    });
  const toggleSwitch = () => {
    setSelect((prev) => !prev);
  };
  const [dliveryFormDriver, { isSuccess, error }] =
    useDliveryFormDriverMutation({
      fixedCacheKey: "deliveryFormDriver"
    });
  const deliverAction = (data: any) => {
    const sendData = {
      idr,
      nameOther: data.nameOther,
      kilometer: data.kilometer,
      listAcceptItemRepaired: listAcceptItemRepaired.listAcceptItemRepaired
    };
    dliveryFormDriver(sendData);
  };
  useEffect(() => {
    if (isSuccess) {
      dispatch(
        setRefresh({
          isRefresh: true,
          message: "refresh_acceptrequest"
        })
      );
      router.dismiss();
      dispatch(
        setNotification({
          buttonTitle: "",
          color: "#E100FF",
          description:
            "ممنون از همراهی شما، تعمیرگاه ما همیشه آماده ارائه خدمات به شما عزیزان است",
          icon: "face-grin-hearts",
          isOpen: true,
          title: "تحویل خودرو"
        })
      );
    }
  }, [isSuccess]);
  return (
    <KeyboardAvoidingView behavior="height" style={styles.container}>
      <Label
        lable="درصورتی که هنگام تحویل شخص دیگری هم حضور دارد نام آن را وارد کنید"
        type="subheader"
      />
      <View style={{ width: "100%", gap: 5 }}>
        <Controller
          control={control}
          rules={{ required: false }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              placeHolder={"نام و نام خانوادگی"}
              iconName={"account-eye"}
              autoFocus={false}
              textAlign="right"
              errorType={errors.nameOther && "empty"}
              error_message={TextContain.error.empty}
              selectTextOnFocus={false}
            />
          )}
          name="nameOther"
        />
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              placeHolder={"کیلومتر ماشین"}
              iconName={"gauge-low"}
              errorType={errors.kilometer && "empty"}
              error_message={TextContain.error.empty}
              autoFocus={false}
              textAlign="left"
              keyboardType="decimal-pad"
              autoCapitalize="none"
              selectTextOnFocus={false}
            />
          )}
          name="kilometer"
        />
      </View>
      <ScrollView
        style={{ width: "100%", maxHeight: height / 2.2 }}
        showsVerticalScrollIndicator={false}
      >
        {requestList.map((item, index) => {
          return (
            <View style={styles.row} key={item._id.toString()}>
              <Label
                lable={item.name}
                type="caption"
                stl={{ color: Colors.dark.font_gray, fontSize: 17 }}
              />
              {item.repairment?.map((item, index) => {
                return (
                  <DeliveryItemForm
                    key={item._id.toString()}
                    items={item}
                    setListValue={setListAcceptItemRepaired}
                  />
                );
              })}
            </View>
          );
        })}
      </ScrollView>
      <View style={{ width: "100%" }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginVertical: 10
          }}
        >
          <View style={{ width: "90%" }}>
            <Label
              lable="لیست تحویل اولیه ماشین به تعمیرگاه را ملاحظه کرده ام و مطابقت دارد"
              type="subheader"
            />
          </View>
          <View style={{ width: "10%", alignItems: "flex-start" }}>
            <Switch
              trackColor={{
                false: "#767577",
                true: "#0B9883"
              }}
              thumbColor={select ? "#f5dd4b" : "#f4f3f4"}
              ios_backgroundColor="#3e3e3e"
              onValueChange={toggleSwitch}
              value={select}
            />
          </View>
        </View>
        <Button
          title="تحویل گرفته ام "
          disable={!select}
          onPress={handleSubmit(deliverAction)}
          width={"100%"}
          image={require("@/assets/images/checklist.png")}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

export default AddDeliver;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    alignItems: "flex-end",
    paddingHorizontal: 20,
    marginBottom: 20,
    top: -10
  },
  row: {
    alignItems: "flex-end",
    justifyContent: "flex-end",
    borderBottomWidth: 0.4,
    borderBottomColor: Colors.dark.bordr_or,
    marginVertical: 10
  }
});
