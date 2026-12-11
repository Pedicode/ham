import Colors from "@/constants/Colors";
import { setNotification } from "@/redux/slices/notification.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { useApproveOilMutation } from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { convertToPersianDateTime } from "@/util/date";
import { displayError } from "@/util/errror_api";
import Icon from "@expo/vector-icons/FontAwesome6";
import { router } from "expo-router";
import React, { useEffect } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import ApproveFiledOilRep from "./ApproveFiledOilRep";
import Button from "./Buttom";
import Label from "./Label";

type Props = {
  item: any;
};

const RecordOilApprove = ({ item }: Props) => {
  const date = convertToPersianDateTime(item.createdAt).split(" ");
  const dispatch = useDispatch();
  const [approveOi, { isError, isLoading, isSuccess, reset, error }] =
    useApproveOilMutation({ fixedCacheKey: "modify-approve" });
  const approveHandler = (data: any) => {
    dispatch(
      setSelectBox({
        content: (
          <ApproveFiledOilRep
            item={data}
            oilId={item._id}
            optId={item.operations[0]._id}
          />
        ),
        title: "قیمت گذاری",
        descript: ""
      })
    );
    router.push("/selectbox");
  };
  const onSubmit = () => {
    const data = {
      idOil: item._id,
      idOpt: item.operations[0]._id
    };
    approveOi(data);
  };
  useEffect(() => {
    if (error) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: displayError(error).message,
          icon: "triangle-exclamation",
          isOpen: true,
          title: displayError(error).title
        })
      );
    }
    if (isSuccess) {
      reset();
      router.back();
    }
  }, [error, isSuccess]);
  return (
    <ScrollView style={styles.row}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          borderRadius: 8,
          borderBottomWidth: 1,
          borderBottomColor: Colors.dark.background,
          paddingVertical: 10
        }}
      >
        <View style={styles.group}>
          <Image
            source={require("../assets/images/time.png")}
            style={{ top: 5, width: 48, height: 48 }}
          />
          <Label
            lable={`${date[0]}\n${date[1]}`}
            type="subheader"
            stl={{
              textAlign: "center",
              lineHeight: 16,
              fontSize: 16
            }}
          />
        </View>
        <View style={styles.group}>
          <Image
            source={require("../assets/images/meter.png")}
            style={{ top: 5, width: 48, height: 48 }}
          />
          <Label
            lable={item.operations[0].kilometer.toString()}
            type="subheader"
            stl={{
              textAlign: "center",
              lineHeight: 20,
              fontSize: 16
            }}
          />
        </View>
      </View>
      <View style={styles.item}>
        <Label
          lable={"لطفا جهت قیمت گذاری برو روی آیتم مورد نظر کلیک کنید"}
          type="subheader"
        />
        {item.operations[0].Services.map((item: any, index: number) => {
          return (
            <TouchableOpacity
              key={`row_${index}`}
              onPress={() => approveHandler(item)}
              style={{
                justifyContent: "space-between",
                flexDirection: "row",
                marginVertical: 3,
                alignItems: "center"
              }}
            >
              {(index + 1)
                .toString()
                .split("")
                .map((item, index) => (
                  <Icon
                    key={`num_${index}`}
                    name={item}
                    size={22}
                    style={{ opacity: 0.5 }}
                    color={Colors.dark.active}
                  />
                ))}
              <View>
                <Label lable={item.service} type="caption" />
                <Label lable={item.nameGoods} type="subheader" />
              </View>
              <View style={{ flexDirection: "row" }}>
                <Label lable={item.needChange} type="caption" />
                <Label lable="/" type="caption" />
                <Label lable={item.deline} type="subheader" />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
      <Animated.View
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: item?.service ? "row" : "column"
        }}
        entering={FadeInUp.duration(700).easing(Easing.ease)}
      >
        <Button
          title={"تایید"}
          onPress={onSubmit}
          style={{ borderRadius: 13 }}
          loader={false}
        />
      </Animated.View>
    </ScrollView>
  );
};

export default RecordOilApprove;

const styles = StyleSheet.create({
  group: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 5
  },
  row: {
    width: "100%",
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginVertical: 2
  },
  item: {
    paddingVertical: 5,
    paddingHorizontal: 5,
    gap: 5,
    ...getRTLStyle()
  }
});
