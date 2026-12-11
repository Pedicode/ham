import AddWorkshop from "@/components/AddWorkshop";
import WorkShopList from "@/components/auth/WorkShopList";
import CornerButton from "@/components/CornerButton";
import { setFormt } from "@/redux/slices/Form.slice";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const DashboardTechnecain = (props: Props) => {
  const dispatch = useDispatch();
  const addWorkshop = (typ: "workshop" | "chainge_oil" | "car_wash") => {
    switch (typ) {
      case "workshop":
        dispatch(
          setFormt({
            content: <AddWorkshop />,
            descript: "لطفا نام تعمیرگاه را جستجو کنید",
            title: "درخواست پذیرش در تعمیرگاه"
          })
        );
        router.push("/form");
        break;
      case "car_wash":
        router.push("/(technecian)/technecian/(carwash)/doing");
        break;
      case "chainge_oil":
        router.push("/(technecian)/technecian/changeoil/doingchangeoil");
        break;
      default:
        break;
    }
  };
  return (
    <View>
      <View style={styles.menu}>
        <CornerButton
          image={require("@/assets/images/workshop.png")}
          title={`ثبت گارگاه`}
          onPress={addWorkshop.bind(undefined, "workshop")}
        />
        <CornerButton
          image={require("@/assets/images/car-oil.png")}
          title={`تعویض روغن`}
          onPress={addWorkshop.bind(undefined, "chainge_oil")}
        />
        <CornerButton
          image={require("@/assets/images/car-wash.png")}
          title={`کارواش`}
          onPress={addWorkshop.bind(undefined, "car_wash")}
        />
      </View>
      <WorkShopList />
    </View>
  );
};

export default DashboardTechnecain;

const styles = StyleSheet.create({
  menu: {
    paddingHorizontal: 10,
    paddingVertical: 30,
    flexDirection: "row",
    marginTop: 30,
    justifyContent: "space-around"
  }
});
