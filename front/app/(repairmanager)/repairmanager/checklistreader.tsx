import CheckReaderItemEdit from "@/components/CheckReaderItemEdit";
import Confirm from "@/components/Confirm";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import Colors from "@/constants/Colors";
import { RepairEnumStatus } from "@/interface/repair_item.interface";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import {
  useActionRequestMutation,
  useCheckupReaderQuery
} from "@/services/repairmangApi";
import { formatCurrencyIRR } from "@/ui/encrypt";
import { getRTLStyle } from "@/ui/rtl";
import Icon from "@expo/vector-icons/FontAwesome6";
import { useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useEffect } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const checklistreader = (props: Props) => {
  const param: any = useRoute().params;
  const dispatch = useDispatch();
  const {
    data,
    isLoading,
    error,
    isSuccess: isDataSuccess,
    refetch
  } = useCheckupReaderQuery({
    idrequest: param.requestId
  });
  const [showAddAccept, setShowAddAccept] = React.useState(false);

  useEffect(() => {
    if (isDataSuccess && data) {
      setShowAddAccept(
        () =>
          !!data.request?.acceptMachin?.result.some(
            (item) => item.type === "in"
          )
      );
    }
  }, [isDataSuccess]);
  const [
    actionRequest,
    {
      data: actionData,
      isLoading: actionLoading,
      error: actionError,
      isSuccess
    }
  ] = useActionRequestMutation({
    fixedCacheKey: "upd-key"
  });
  const confirm = () => {
    const status = {
      idr: data?.request._id,
      status: RepairEnumStatus.SEND_CHEKLIST_FOR_ACCEPT
    };
    actionRequest(status);
  };
  useEffect(() => {
    if (isSuccess) {
      dispatch(
        setRefresh({
          isRefresh: true,
          message: "refetch_WaitingAccept"
        })
      );
      router.push("/(repairmanager)/repairmanager/(tabs)/dashboard");
    }
  }, [isSuccess]);
  const sendCheckup = () => {
    switch (param.type) {
      case "repairmanager":
        dispatch(
          setSelectBox({
            title:
              param.type === "repairmanager"
                ? "ارسال چکاپ اولیه"
                : "آغاز تعمیر",
            content: <Confirm ConfirmHandler={confirm} />,
            descript: ""
          })
        );
        dispatch(
          setRefresh({
            isRefresh: true,
            message: "refetch_repairing"
          })
        );
        router.push("/selectbox");
        break;
      case "acceptToRepairing":
        const status = {
          idr: data?.request._id,
          status: RepairEnumStatus.REPAIRING
        };
        actionRequest(status);
        dispatch(
          setRefresh({
            isRefresh: true,
            message: "botoomRefresh"
          })
        );
        router.back();
        break;
      default:
        break;
    }
  };
  const getMachine = () => {
    router.push({
      pathname: "/(repairmanager)/repairmanager/acceptmachin",
      params: {
        idr: param.requestId
      }
    });
  };
  const [isNotFocus, setIsNotFocus] = React.useState(false);

  useFocusEffect(
    useCallback(() => {
      if (!isNotFocus) {
        refetch;
      }
      setIsNotFocus(true);
      return () => {
        setIsNotFocus(false); // Reset the state when unfocusing
      };
    }, [isNotFocus])
  );
  const CheckReaderItemEditMemo = React.memo(CheckReaderItemEdit);
  return (
    <LinearGradient
      colors={[Colors.dark.background, Colors.dark.header]}
      end={{ x: 0, y: 0 }}
      start={{ x: 1, y: 0 }}
      style={styles.container}
    >
      <HeaderBack>
        <View style={{ flexDirection: "row-reverse", gap: 15 }}>
          {!showAddAccept ? (
            <TouchableOpacity style={styles.btn} onPress={getMachine}>
              <Icon name={"truck-medical"} size={32} color={"#000"} />
              <Label
                lable="فرم ورودی"
                type="caption"
                stl={{ color: "#000", fontSize: 12, top: -5 }}
              />
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity style={styles.btn} onPress={sendCheckup}>
            <Icon
              name={
                param.type === "repairmanager"
                  ? "check-to-slot"
                  : "truck-medical"
              }
              size={32}
              color={Colors.dark.back_blue}
            />
            <Label
              lable={
                param.type === "repairmanager"
                  ? "اعلام اتمام چکاپ اولیه"
                  : "مایشین به تعمیر برود"
              }
              type="caption"
              stl={{ color: Colors.dark.back_blue, fontSize: 12, top: -5 }}
            />
            {/* <Label lable={"ثبت نهایی"} type="caption" stl={{ color: "#000" }} /> */}
          </TouchableOpacity>
        </View>
      </HeaderBack>
      <View style={{ ...getRTLStyle() }}>
        {param.type === "acceptToRepairing" ? (
          <View style={styles.row_group}>
            <Label
              lable={"قیمت بعد از تایید کارفرما"}
              type="caption"
              stl={{
                color: Colors.dark.back_blue,
                paddingRight: 10,
                fontSize: 14
              }}
            />
            <Label
              lable={formatCurrencyIRR(data?.totalFinalFeeAfter || 0)}
              type="caption"
              stl={{
                color: Colors.dark.back_blue,
                paddingRight: 10,
                fontSize: 14
              }}
            />
          </View>
        ) : null}
        <View style={styles.row_group}>
          <View>
            {param.type !== "acceptToRepairing" ? (
              <Label
                lable={"نمایش برای کارفرما"}
                type="subheader"
                stl={{ color: "#000", paddingRight: 10, fontSize: 9 }}
              />
            ) : null}
            <Label
              lable={
                param.type !== "acceptToRepairing"
                  ? "جمع کل قیمت نهایی"
                  : "قیمت که شما داده اید"
              }
              type="caption"
              stl={{
                color: Colors.dark.back_blue,
                paddingRight: 10,
                fontSize: 14
              }}
            />
          </View>
          <Label
            lable={formatCurrencyIRR(data?.totalFinalFee || 0)}
            type="caption"
            stl={{ color: Colors.dark.back_blue }}
          />
        </View>
        <View style={styles.row_group}>
          <Label
            lable={"جمع کل قیمت کارشناس"}
            type="subheader"
            stl={{ color: Colors.dark.font_org, paddingRight: 10 }}
          />
          <Label
            lable={formatCurrencyIRR(data?.totalTechFee || 0)}
            type="caption"
            stl={{ color: "#000" }}
          />
        </View>
      </View>
      {isLoading && <Loader />}
      {data && (
        <FlatList
          data={data.request.requestRepairList}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item, index }) => {
            return (
              <CheckReaderItemEditMemo
                color={[Colors.dark.machine_back_own, Colors.dark.header]}
                itemData={item}
                index={index + 1}
                idr={data.request._id}
                type={param.type}
              />
            );
          }}
        />
      )}
    </LinearGradient>
  );
};

export default checklistreader;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flex: 1
  },
  row_group: {
    flexDirection: "row",
    gap: 30,
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  btn: {
    justifyContent: "center",
    alignItems: "center"
  }
});
