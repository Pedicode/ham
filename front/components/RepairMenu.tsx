import RegDriver from "@/app/(auth)/(registery)/registery/reg_deriver";
import Organization from "@/app/(auth)/(registery)/registery/reg_organization";
import { setFormt } from "@/redux/slices/Form.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { RootState } from "@/redux/store";
import { getRTLStyle } from "@/ui/rtl";
import { router } from "expo-router";
import React from "react";
import { Dimensions, ScrollView, StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import AddCarByOther from "./AddCarByOther";
import CornerButton from "./CornerButton";
import GroupBox from "./GroupBox";

type Props = {};
const width = Dimensions.get("window").width;
const howMany = Math.floor(width / 90);
const sizeMenu = howMany * 90;
// const gap = Math.floor(width - sizeMenu) / howMany - howMany * 10;
const RepairMenu = (props: Props) => {
  const dispatch = useDispatch();
  const profile = useSelector((state: RootState) => state.profile);
  const noteHandler = () => {
    router.push({
      pathname: "/note",
      params: { machinId: "none" }
    });
  };

  const acceptHandler = () => {
    router.push("/repairmanager/accept");
  };

  const visitHandler = () => {
    router.push("/repairmanager/visitperioud");
  };
  const announce = () => {
    router.push("/alarm");
  };
  const addArchive = () => {
    router.push("/repairmanager/addArchive");
  };
  const inPersonAdmission = () => {
    router.push("/repairmanager/inPersonAdmission");
  };

  const driverReg = (typeUser: "driver" | "org" | "tech" | "wash" | "oil") => {
    switch (typeUser) {
      case "driver":
        dispatch(
          setSelectBox({
            content: <RegDriver showHeder={false} />,
            descript: "",
            title: "ثبت نام راننده"
          })
        );
        break;
      case "org":
        dispatch(
          setSelectBox({
            content: <Organization showHeder={false} />,
            descript: "",
            title: "ثبت نام سازمان"
          })
        );
        break;

      case "wash":
        router.push("/(repairmanager)/repairmanager/services/carwash");
        break;
      case "oil":
        router.push("/(repairmanager)/repairmanager/services/changeoil");
        break;
    }

    router.push("/selectbox");
  };
  const servicesHandler = (typeUser: "wash" | "oil") => {
    switch (typeUser) {
      case "wash":
        router.push("/(repairmanager)/repairmanager/services/carwash");
        break;
      case "oil":
        router.push("/(repairmanager)/repairmanager/services/changeoil");
        break;
    }
  };
  const addMachin = () => {
    dispatch(
      setFormt({
        content: <AddCarByOther />,
        descript: "",
        title: "ثبت ماشین"
      })
    );
    router.push("/form");
  };
  return (
    <ScrollView style={styles.containers}>
      <GroupBox lable="سرویس" TextStyle={{ fontSize: 16 }}>
        <View style={styles.row}>
          <CornerButton
            image={require("@/assets/images/car-wash.png")}
            title={`کارواش`}
            onPress={servicesHandler.bind(this, "wash")}
          />
          <CornerButton
            image={require("@/assets/images/oil-change.png")}
            title={`تعویض روغن`}
            onPress={servicesHandler.bind(this, "oil")}
          />
        </View>
      </GroupBox>
      <GroupBox
        lable="پذیرش و ثبت"
        style={{ justifyContent: "flex-start" }}
        TextStyle={{ fontSize: 16 }}
      >
        <View style={styles.row}>
          <CornerButton
            image={require("@/assets/images/repair.png")}
            title={`پذیرش حضوری`}
            onPress={inPersonAdmission}
          />
          <CornerButton
            image={require("@/assets/images/archive_save.png")}
            title={`ثبت پرونده تعمیر`}
            onPress={addArchive}
          />
          <CornerButton
            image={require("@/assets/images/truck_icon.png")}
            title={`ثبت نام راننده`}
            onPress={driverReg.bind(this, "driver")}
          />
          <CornerButton
            image={require("@/assets/images/organ_icon.png")}
            title={`ثبت نام سازمان`}
            onPress={driverReg.bind(this, "org")}
          />

          <CornerButton
            image={require("@/assets/images/repairment.png")}
            title={`ثبت ماشین`}
            onPress={addMachin}
          />
        </View>
      </GroupBox>
      <GroupBox lable="فرم های خام" TextStyle={{ fontSize: 16 }}>
        <View style={styles.row}>
          <CornerButton
            image={require("@/assets/images/checklist.png")}
            title={`پذیرش`}
            onPress={acceptHandler}
          />
          <CornerButton
            image={require("@/assets/images/visit.png")}
            title={`بازدید دوره ای`}
            onPress={visitHandler}
          />
        </View>
      </GroupBox>
      <GroupBox lable="سایر امکانات" TextStyle={{ fontSize: 16 }}>
        <View style={styles.row}>
          <CornerButton
            image={require("@/assets/images/note.png")}
            title={`یاداشت`}
            onPress={noteHandler}
          />
          <CornerButton
            image={require("@/assets/images/aralm.png")}
            title={`اعلام ها`}
            onPress={announce}
          />
        </View>
      </GroupBox>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  containers: {
    flex: 1,
    paddingVertical: 20,
    ...getRTLStyle()
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",

    rowGap: 10,
    columnGap: 10,
    gap: 10
  }
});
export default RepairMenu;
