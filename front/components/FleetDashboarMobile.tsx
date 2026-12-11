import RegDriver from "@/app/(auth)/(registery)/registery/reg_deriver";
import Organization from "@/app/(auth)/(registery)/registery/reg_organization";
import { setFormt } from "@/redux/slices/Form.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { RootState } from "@/redux/store";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import AddCarByOther from "./AddCarByOther";
import Chartfleet from "./Chartfleet";
import CornerButton from "./CornerButton";
import DriversHorizontalList from "./DriversHorizontalList";
import FleetMAchineList from "./FleetMAchineList";
import SubOrgans from "./SubOrgans";

type Props = {};

const FleetDashboarMobile = (props: Props) => {
  const dispatch = useDispatch();
  const profile = useSelector((state: RootState) => state.profile);
  const driverReg = (typeUser: "driver" | "machin" | "request" | "org") => {
    switch (typeUser) {
      case "org":
        dispatch(
          setSelectBox({
            content: (
              <Organization showHeder={false} code={profile.uid.username} />
            ),
            descript: "",
            title: "ثبت نام زیرمجموعه"
          })
        );
        router.push("/selectbox");
        break;
      case "machin":
        dispatch(
          setFormt({
            content: <AddCarByOther codeOrgan={profile._id} />,
            descript: "",
            title: "ثبت ماشین"
          })
        );
        router.push("/form");
        break;
      case "driver":
        dispatch(
          setSelectBox({
            content: <RegDriver showHeder={false} codeOrgan={profile._id} />,
            descript: "",
            title: "ثبت نام راننده"
          })
        );
        router.push("/selectbox");
        break;
    }
  };
  const noteHandler = () => {
    router.push({
      pathname: "/note",
      params: { machinId: "none" }
    });
  };
  const gasHandler = () => {
    router.push({
      pathname: "/(fleetmanager)/fleetmanager/listgas"
    });
  };
  const reprorHandler = () => {
    router.push({
      pathname: "/(fleetmanager)/fleetmanager/listreport"
    });
  };
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <CornerButton
          image={require("@/assets/images/organ_icon.png")}
          title={`واحد جدید`}
          onPress={() => driverReg("org")}
        />
        <CornerButton
          image={require("@/assets/images/new_car.png")}
          title={`ماشین جدید`}
          onPress={() => driverReg("machin")}
        />
        <CornerButton
          image={require("@/assets/images/truck_icon.png")}
          title={`راننده جدید`}
          onPress={() => driverReg("driver")}
        />
        <CornerButton
          image={require("@/assets/images/note.png")}
          title="یادداشت ها"
          onPress={noteHandler}
        />

        <CornerButton
          image={require("@/assets/images/gas.png")}
          title="مدیریت سوخت"
          onPress={gasHandler}
        />
        <CornerButton
          image={require("@/assets/images/event_r.png")}
          title="مدیریت کارکرد"
          onPress={reprorHandler}
        />

        {/* <CornerButton
          image={require("@/assets/images/req_repair.png")}
          title={`درخواست تعمیرات`}
        /> */}
      </View>
      <Chartfleet />
      <SubOrgans />
      <FleetMAchineList />
      <DriversHorizontalList />
    </View>
  );
};

export default FleetDashboarMobile;

const styles = StyleSheet.create({
  wrap: {
    justifyContent: "center",
    alignItems: "center"
  },
  row: {
    marginBottom: 10,
    marginTop: 40,
    gap: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    flexShrink: 1,

    justifyContent: "space-around"
  }
});
