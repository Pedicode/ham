import Colors from "@/constants/Colors";
import { setFormt } from "@/redux/slices/Form.slice";
import { setOneMashine } from "@/redux/slices/oneMachinShowSlice";
import { useGetOnMachinShowQuery } from "@/services/oneMachinApi";
import { getRTLStyle } from "@/ui/rtl";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import React, { useEffect } from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";
import Label from "./Label";
import ModifyProfile from "./ModifyProfile";
type Props = {
  idm: string;
};

const MachinDriverHeader = ({ idm }: Props) => {
  const { data, isSuccess } = useGetOnMachinShowQuery({ idm: idm });
  const dispatch = useDispatch();
  const back = () => {
    router.replace("/driver/dashboard");
  };

  const edit = () => {
    dispatch(
      setFormt({
        closeEnable: false,
        content: <ModifyProfile data={data} />,
        isOpen: false,
        title: "ویرایش اطلاعات ماشین",
        descript: ""
      })
    );
    router.push("/form");
  };
  useEffect(() => {
    data && dispatch(setOneMashine(data));
  }, [idm]);
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={{ flexDirection: "row", alignItems: "center" }}
        onPress={back}
      >
        <MaterialIcons
          name="keyboard-arrow-left"
          size={32}
          color={Colors.dark.black}
        />
        <Label lable="برگشت" type="caption" stl={{ left: -10 }} />
      </TouchableOpacity>

      {data ? (
        <>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
            <View style={{ ...getRTLStyle() }}>
              <Label
                lable="کیلومتر فعلی"
                type="subheader"
                stl={{ fontSize: 12 }}
              />
              <Label
                lable={isSuccess ? data.kilometers.kilometer.toString() : "0"}
                type="subheader"
                stl={{ fontSize: 20 }}
              />
            </View>
            <Image source={require("../assets/images/kilometer.png")} />
          </View>
          <TouchableOpacity
            style={{ flexDirection: "row", alignItems: "center" }}
            onPress={edit}
          >
            <MaterialIcons
              name="build-circle"
              size={32}
              color={Colors.dark.icon_org}
            />
          </TouchableOpacity>
        </>
      ) : null}
    </View>
  );
};

export default MachinDriverHeader;

const styles = StyleSheet.create({
  header: {
    width: Dimensions.get("window").width,
    height: 60,
    zIndex: 99,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    alignItems: "center"
  }
});
