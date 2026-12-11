import RegDriver from "@/app/(auth)/(registery)/registery/reg_deriver";
import Organization from "@/app/(auth)/(registery)/registery/reg_organization";
import { setFormt } from "@/redux/slices/Form.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { RootState } from "@/redux/store";
import { getRTLStyle } from "@/ui/rtl";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import AddCarByOther from "./AddCarByOther";
import Chartfleet from "./Chartfleet";
import CornerButton from "./CornerButton";
import DriversHorizontalList from "./DriversHorizontalList";
import FleetMAchineList from "./FleetMAchineList";
import GroupBox from "./GroupBox";
import SubOrgans from "./SubOrgans";

type Props = {};

const WebFleetManagerHome = (props: Props) => {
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
  const { width } = useWindowDimensions();
  return (
    <View style={styles.container}>
      <View
        style={{
          width: "100%",
          marginTop: 20,
          flexDirection: "row-reverse",
          justifyContent: "space-between"
        }}
      >
        <GroupBox
          lable="عملیات"
          style={{
            maxWidth: width / 1.5,
            ...getRTLStyle()
          }}
        >
          <View
            style={[
              {
                paddingHorizontal: 10,
                flexWrap: "wrap",
                flexGrow: 1
              },
              styles.row
            ]}
          >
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
            {/* <CornerButton
              image={require("@/assets/images/req_repair.png")}
              title={`درخواست تعمیرات`}
            /> */}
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
          </View>
        </GroupBox>

        <View style={{ flex: 1, alignItems: "center" }}>
          <Chartfleet />
        </View>
      </View>
      <View style={styles.wrap}>
        <View style={{ width: width / 2 - 80 }}>
          <SubOrgans />
        </View>

        <View style={[styles.cloumn, { maxWidth: width / 2, top: -130 }]}>
          <DriversHorizontalList />
          <FleetMAchineList />
        </View>
      </View>
    </View>
  );
};

export default WebFleetManagerHome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center"
  },
  cloumn: {
    gap: 10,
    top: -1
  },
  row: {
    flexDirection: "row",

    gap: 10
  },
  wrap: {
    width: "100%",
    flexDirection: "row",
    gap: 10,

    justifyContent: "space-between",
    alignItems: "flex-start"
  }
});
