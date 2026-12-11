import Label from "@/components/Label";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { RootState } from "@/redux/store";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

import CornerButton from "@/components/CornerButton";
import SaveKilometer from "@/components/SaveKilometer";
import ShowPelack from "@/components/ShowPelack";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { getShadowStyle } from "@/ui/shadow";

type Props = {};

const Mycar = (props: Props) => {
  const machine = useSelector((state: RootState) => state.oneMashine);
  const dispatch = useDispatch();
  const onPresssHandler = () => {
    dispatch(
      setSelectBox({
        content: (
          <SaveKilometer
            previousKilometer={machine.kilometers.kilometer}
            machineID={machine._id}
          />
        ),
        descript: `کیلومتر فعلی :${machine.kilometers.kilometer}`,
        title: "کیلومتر جدید"
      })
    );
    router.push("/selectbox");
  };

  const crawashHandler = () => {
    router.push({
      pathname: "/(driver)/driver/carwash",
      params: { machinId: machine._id ? machine._id : "" }
    });
  };
  const chaingOilHandler = () => {
    router.push({
      pathname: "/(driver)/driver/chaingOil",
      params: { machinId: machine._id ? machine._id : "" }
    });
  };
  const gasHandler = () => {
    router.push({
      pathname: "/(driver)/driver/gas",
      params: {
        machinId: machine._id ? machine._id : "",
        kilometer: machine.kilometers.kilometer
      }
    });
  };
  const reprorHandler = () => {
    router.push({
      pathname: "/(driver)/driver/report",
      params: {
        machinId: machine._id ? machine._id : "",
        kilometer: machine.kilometers.kilometer
      }
    });
  };

  const noteHandler = () => {
    router.push({
      pathname: "/note",
      params: { machinId: machine._id ? machine._id : "" }
    });
  };
  const { width } = useWindowDimensions();
  return (
    <View style={styles.container}>
      <View style={styles.wrap}>
        <View
          style={{
            height: 201,
            width: Size.mobile.form_width,
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <Image
            source={require("@/assets/images/curell.png")}
            style={{ top: -15 }}
          />
          <Image
            source={{ uri: machine.machineID.image }}
            style={{
              width: "60%",
              height: "50%",
              position: "absolute",
              top: 30,
              zIndex: 9999999999
            }}
            resizeMode="contain"
          />
        </View>
        <View
          style={{
            width: "100%",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <Label
            lable={`${machine.machineID.type} / ${machine.machineID.model}(${machine.machineID.typeMachein})`}
            type="caption"
            numberOfLines={1}
            stl={{ fontSize: 13, width: "100%", textAlign: "center" }}
          />
          <Label
            lable={`${machine.machineID.description}`}
            type="subheader"
            numberOfLines={1}
            stl={{
              fontSize: 13,
              width: "100%",
              textAlign: "center",
              color: "#fff"
            }}
          />
          <ShowPelack
            pelack={machine.pelack}
            styleContainer={{
              alignItems: "center"
            }}
            style={{ width: width - 100, top: 20 }}
          />
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.menu}>
          <CornerButton
            image={require("@/assets/images/kilometer_big.png")}
            title={`به روز رسانی ${"\n"} کیلومتر`}
            onPress={onPresssHandler}
          />
          <CornerButton
            image={require("@/assets/images/note.png")}
            title="یادداشت ها"
            onPress={noteHandler}
          />
          <CornerButton
            image={require("@/assets/images/car-wash.png")}
            title="کارواش"
            onPress={crawashHandler}
          />
          <CornerButton
            image={require("@/assets/images/car-oil.png")}
            title="تعویض روغن"
            onPress={chaingOilHandler}
          />
          <CornerButton
            image={require("@/assets/images/gas.png")}
            title="مدیریت سوخت"
            onPress={gasHandler}
          />
          <CornerButton
            image={require("@/assets/images/event_r.png")}
            title="ثبت کارکرد"
            onPress={reprorHandler}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Mycar;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center"
  },
  wrap: {
    width: Size.mobile.form_width,
    paddingBottom: 20,
    backgroundColor: Colors.dark.header,
    alignItems: "center",
    justifyContent: "center",

    borderRadius: 12,
    ...getShadowStyle()
  },
  menu: {
    width: Size.mobile.width,
    flexDirection: "row",
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexWrap: "wrap",
    rowGap: 10,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 20
  }
});
