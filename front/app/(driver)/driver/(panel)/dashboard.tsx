import AddCarForm from "@/components/AddCarForm";
import AddCircle from "@/components/AddCircle";
import Learning from "@/components/Learning";
import ListMachines from "@/components/ListMachines";
import { TextContain } from "@/constants/TextContain";
import { setFormt } from "@/redux/slices/Form.slice";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const Dashboard = (props: Props) => {
  const dispatch = useDispatch();
  const onPresssHandler = () => {
    dispatch(
      setFormt({
        closeEnable: false,
        content: <AddCarForm />,
        isOpen: false,
        title: "فرم ثبت ماشین",
        descript: TextContain.form_reg_machine_des
      })
    );
    router.push("/form");
  };
  const action = (item: any) => {};
  return (
    <View style={styles.driver_container}>
      {/* <EmptyList /> */}
      <AddCircle presssHandler={onPresssHandler} />
      <Learning />
      <ListMachines />
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  driver_container: {
    flex: 1,
    paddingVertical: 50,
    justifyContent: "center",
    alignItems: "center"
  }
});
