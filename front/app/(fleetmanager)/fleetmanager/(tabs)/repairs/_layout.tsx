import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";

import CustomTopTab from "@/components/CustomTopTab";
import Colors from "@/constants/Colors";
import { useGetAmarFleetQuery } from "@/services/fleetApi";
import Deliveried from "./deliveried";
import DeliveryFleet from "./deliveryFleet";
import Events from "./events";
import Repairing from "./repairing";

type Props = {};

const Tab = createMaterialTopTabNavigator();

const LayoutRepairs = (props: Props) => {
  const { data, isSuccess, isFetching, error } = useGetAmarFleetQuery(
    undefined,
    { pollingInterval: 5000 }
  );
  const [bajet, setBajet] = useState<any>();
  useEffect(() => {
    if (isSuccess && data) {
      const item = [
        {
          name: "repairing",
          count:
            data?.grouped.find((item) => item._id === "repairing")?.count ?? 0
        },
        {
          name: "dreleviryFleet",
          count:
            data?.grouped.find((item) => item._id === "delivering")?.count ?? 0
        },
        {
          name: "drelevired",
          count:
            data?.grouped.find((item) => item._id === "delivered")?.count ?? 0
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
      initialRouteName="events"
    >
      <Tab.Screen
        name="drelevired"
        options={{ title: "تحویل گرفته" }}
        component={Deliveried}
      />
      <Tab.Screen
        name="dreleviryFleet"
        options={{ title: "آماده تحویل" }}
        component={DeliveryFleet}
      />
      <Tab.Screen
        name="repairing"
        options={{ title: "درحال تعمیر" }}
        component={Repairing}
      />
      <Tab.Screen
        name="events"
        options={{ title: "رویداد ها" }}
        component={Events}
      />
    </Tab.Navigator>
  );
};

export default LayoutRepairs;

const styles = StyleSheet.create({});
