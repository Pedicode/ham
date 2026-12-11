import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import React, { useEffect } from "react";
import { StyleSheet } from "react-native";

import CustomTopTab from "@/components/CustomTopTab";
import Colors from "@/constants/Colors";

import { setRefresh } from "@/redux/slices/refresh.slice";
import { setTopTabBaget } from "@/redux/slices/topTabBagetslice";
import { RootState } from "@/redux/store";
import { useCartableAmarQuery } from "@/services/technecianApi";
import { useFocusEffect } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import Archive from "./archive";
import Customers from "./customers";

type Props = {};

const Tab = createMaterialTopTabNavigator();

const ReportLayout = (props: Props) => {
  const dispatch = useDispatch();
  const { data, refetch } = useCartableAmarQuery();

  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  useFocusEffect(() => {
    if (data) {
      const newData = [
        {
          index: 0,
          count: data.initial
        },
        {
          index: 1,
          count: data.repairing
        }
      ];
      dispatch(setTopTabBaget({ item: newData }));
    }
  });
  useEffect(() => {
    if (refrehs.isRefresh) {
      switch (refrehs.message) {
        case "refetch_WaitingAccept":
          refetch();
          dispatch(
            setRefresh({
              isRefresh: false,
              message: ""
            })
          );

        default:
          break;
      }
    }
  }, [refrehs]);
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTopTab {...props} />}
      screenOptions={{
        animationEnabled: true,
        sceneStyle: { backgroundColor: Colors.dark.background }
      }}
    >
      <Tab.Screen
        name="customers"
        options={{ title: "مشتریان" }}
        component={Customers}
      />
      <Tab.Screen
        name="archive"
        options={{ title: "آرشیو" }}
        component={Archive}
      />
    </Tab.Navigator>
  );
};

export default ReportLayout;

const styles = StyleSheet.create({});
