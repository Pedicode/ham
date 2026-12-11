import CustomTopTab from "@/components/CustomTopTab";
import Colors from "@/constants/Colors";
import { useAmarRepairMnagerQuery } from "@/services/repairmangApi";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import Deleviry from "./deleviry";
import Perepairing from "./perepairing";
import Repairing from "./repairing";

type Props = {};

const Tab = createMaterialTopTabNavigator();

const RepairLayout = (props: Props) => {
  const { data, error, isSuccess, isFetching, refetch } =
    useAmarRepairMnagerQuery(undefined, {
      pollingInterval: 5000
    });

  const [bajet, setBajet] = useState<any>();

  useEffect(() => {
    if (isSuccess && data) {
      const item = [
        {
          name: "repairing",
          count: data.repairing
        },
        {
          name: "dreleviry",
          count: data.delivery
        },
        {
          name: "perepairing",
          count: data.finished_repairing
        }
      ];
      setBajet(() => item);
    }
  }, [isSuccess, data, isFetching]);
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTopTab {...props} baget={bajet} />}
      screenOptions={{
        animationEnabled: true,
        sceneStyle: { backgroundColor: Colors.dark.background }
      }}
      initialRouteName="dreleviry"
    >
      <Tab.Screen
        name="dreleviry"
        options={{ title: "درحال تحویل" }}
        component={Deleviry}
      />
      <Tab.Screen
        name="repairing"
        options={{ title: "درحال تعمیر" }}
        component={Repairing}
      />
      <Tab.Screen
        name="perepairing"
        options={{ title: "تحویل داده شده" }}
        component={Perepairing}
      />
    </Tab.Navigator>
  );
};

export default RepairLayout;

const styles = StyleSheet.create({});
