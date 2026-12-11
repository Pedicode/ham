import AddDateForm from "@/components/AddDateForm";
import AddRequest from "@/components/AddRequest";
import Button from "@/components/Buttom";
import ImageGellary from "@/components/ImageGellary";
import Label from "@/components/Label";
import Line from "@/components/Line";
import Loader from "@/components/Loader";
import RequestItem from "@/components/RequestItem";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { TextContain } from "@/constants/TextContain";
import {
  Activiation,
  RepairEnumStatus,
  ResultOfAccept,
  TypeUser
} from "@/interface/repair_item.interface";
import { setFormt } from "@/redux/slices/Form.slice";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { RootState } from "@/redux/store";
import {
  useAcceptFormDriverMutation,
  useAcceptSendDateDriverMutation
} from "@/services/driverApi";
import { useGetRequestRepairQuery } from "@/services/requestRepairDriverApi";
import { getRTLStyle } from "@/ui/rtl";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { FlatList, Platform, ScrollView, StyleSheet, View } from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch, useSelector } from "react-redux";

type Props = {};

const Request = (props: Props) => {
  const { mycar } = useLocalSearchParams<{ mycar: string }>();

  const { data, isLoading, isSuccess, error, refetch } =
    useGetRequestRepairQuery({
      mid: mycar
    });
  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  const [getDate, setGetDate] = useState(false);
  const [acceptForm, setAcceptForm] = useState(false);
  const dispatch = useDispatch();
  const onSubmit = () => {
    dispatch(
      setFormt({
        content: <AddRequest userRequest={TypeUser.DRIVER} />,
        descript: "",
        title: "درخواست تعمیرات",
        closeEnable: false,
        isOpen: true
      })
    );
    router.push("/form");
  };
  const [AcceptRequestData, setAcceptRequestData] = useState<ResultOfAccept[]>(
    []
  );
  const RequestItemMemo = React.memo(RequestItem);
  const [acceptSendDateDriver, { reset, isLoading: isloadingSendData }] =
    useAcceptSendDateDriverMutation({
      fixedCacheKey: "acceptSendDateDriver"
    });
  const machine = useSelector((state: RootState) => state.oneMashine);
  useEffect(() => {
    if (refrehs.isRefresh) {
      switch (refrehs.message) {
        case "refresh_acceptrequest":
          refetch();
          dispatch(
            setRefresh({
              isRefresh: false,
              message: ""
            })
          );
          break;
        default:
          break;
      }
    }
  }, [refrehs]);

  useEffect(() => {
    if (isSuccess && data) {
      data.lastStatus.status ===
        RepairEnumStatus.ACCEPT_BY_REPAIR_MANAGER_SEND_DATE &&
      data.machineDetails?.owner
        ? setGetDate(() => true)
        : null;
      data?.acceptMachin?.statusFirs === Activiation.UNKNOWN
        ? setAcceptForm(() => true)
        : data?.acceptMachin?.statuslast === Activiation.UNKNOWN &&
          data.lastStatus.status === RepairEnumStatus.DELIVERING
        ? setAcceptForm(() => true)
        : setAcceptForm(() => false);
    }
  }, [isSuccess]);

  const sendHAndlerDate = (date: any) => {
    const sendDate = {
      idr: data?._id,
      status: RepairEnumStatus.ACCEPT_BY_DRIVER_SEND_DATE,
      date: date
    };
    acceptSendDateDriver(sendDate);
    reset();
    setGetDate(() => false);
  };
  const [
    acceptFormDriver,
    { error: errorAcceptFormDriver, reset: resetAcceptFormDriver }
  ] = useAcceptFormDriverMutation();
  const acceptFormHandler = () => {
    const sendRequest = {
      idr: data?._id,
      status:
        data?.acceptMachin?.statusFirs === Activiation.UNKNOWN
          ? "first"
          : "last"
    };
    acceptFormDriver(sendRequest);
    resetAcceptFormDriver();
    setAcceptForm(() => false);
  };
  useEffect(() => {
    if (acceptForm && data?.acceptMachin) {
      if (data.acceptMachin.statusFirs === "active") {
        const out = data.acceptMachin.result.filter(
          (item) => item.type === "out"
        );
        setAcceptRequestData(() => out);
      } else {
        const input = data.acceptMachin.result.filter(
          (item) => item.type === "in"
        );
        setAcceptRequestData(() => input);
      }
    }
  }, [acceptForm]);
  const [isNotFocus, setIsNotFocus] = React.useState(false);

  useFocusEffect(
    useCallback(() => {
      if (!isNotFocus) {
        refetch();
      }
      setIsNotFocus(true);
      return () => {
        setIsNotFocus(false); // Reset the state when unfocusing
      };
    }, [isNotFocus])
  );
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{ paddingBottom: 30 }}
    >
      <View style={styles.container}>
        {getDate && (
          <View style={styles.form}>
            <View
              style={{
                justifyContent: "center",
                width: "100%",
                alignItems: "flex-end"
              }}
            >
              <Label
                lable="تاریخ حضور در تعمیرگاه را مشخص کنید "
                type="caption"
                stl={{ top: -30, right: -40 }}
              />
              <Line />
              <AddDateForm
                isLoading={isloadingSendData}
                submit={sendHAndlerDate}
              />
            </View>
          </View>
        )}
        {acceptForm && AcceptRequestData.length > 0 ? (
          <View style={styles.formAccept}>
            <Label
              lable={
                data?.acceptMachin?.statusFirs === Activiation.UNKNOWN
                  ? "فرم ورودی"
                  : "فرم خروجی"
              }
              type="header"
            />
            <Line />
            <View>
              {data && data.acceptMachin?.media ? (
                <ImageGellary
                  height={100}
                  width={100}
                  images={data.acceptMachin.media}
                  title="تصاویر ماشین"
                />
              ) : null}
            </View>
            <Line />

            <FlatList
              data={AcceptRequestData}
              renderItem={({ item, index }) => {
                return (
                  <View style={{ marginVertical: 5 }}>
                    <View
                      style={{
                        flexDirection: "row",
                        gap: 5,
                        justifyContent: "space-between"
                      }}
                    >
                      <Label
                        lable={item.title}
                        type="subheader"
                        stl={{ fontSize: 16 }}
                      />
                      <Label
                        lable={item.status}
                        type="caption"
                        stl={{
                          fontSize: 16,
                          color:
                            item.status === "ok"
                              ? Colors.dark.active
                              : item.status === "ch"
                              ? Colors.dark.error
                              : item.status === "re"
                              ? Colors.dark.blue_icon
                              : "#000"
                        }}
                      />
                    </View>
                    {item.description && (
                      <Label
                        lable={item.description}
                        type="subheader"
                        stl={{ fontSize: 16 }}
                      />
                    )}
                  </View>
                );
              }}
              keyExtractor={(item, index) => item._id || `accept_${index}`}
            />
            <View style={{ marginBottom: 30 }}>
              <Button onPress={acceptFormHandler} title="می پذیرم" />
            </View>
          </View>
        ) : null}
        {isLoading && <Loader />}
        {data && data?._id && (
          <View
            style={{
              flex: 1,
              width: "100%",
              overflow: "hidden",
              height: Platform.OS === "web" ? "100%" : "auto"
            }}
          >
            <RequestItemMemo itemData={data} index={1} owner={machine.owner} />
          </View>
        )}
        {!data && (
          <View style={styles.wrap}>
            <Label
              lable={TextContain.dear_driver}
              type="caption"
              stl={{ fontSize: 20 }}
            />
            <Label
              lable={TextContain.request_repair}
              type="subheader"
              stl={{ marginTop: -30, fontSize: 16 }}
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
                style={{ borderRadius: 13 }}
              />
            </Animated.View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default Request;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: "center",
    width: "100%"

    // ...getRTLStyle(),
  },
  wrap: {
    flex: 1,
    width: Size.mobile.form_width,
    alignItems: "flex-end",
    gap: 10
  },
  form: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: Colors.dark.background,
    position: "absolute",
    top: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000
  },
  formAccept: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: Colors.dark.background,
    position: "absolute",
    top: 0,
    ...getRTLStyle(),
    zIndex: 1000
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 5
  }
});
