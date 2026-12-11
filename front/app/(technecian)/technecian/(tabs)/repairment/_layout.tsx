import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";

import CustomTopTab from "@/components/CustomTopTab";
import Colors from "@/constants/Colors";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { RootState } from "@/redux/store";
import { useCartableAmarQuery } from "@/services/technecianApi";
import { useDispatch, useSelector } from "react-redux";
import Checkup from "./checkup";
import Repaired from "./repaired";
import RpairList from "./repairList";

type Props = {};

const Tab = createMaterialTopTabNavigator();

const RLayout = (props: Props) => {
  const dispatch = useDispatch();
  const { data, refetch, isSuccess, isFetching } = useCartableAmarQuery(
    undefined,
    {
      pollingInterval: 2000
    }
  );
  const [bajet, setBajet] = useState<any>();
  useEffect(() => {
    if (isSuccess && data) {
      const item = [
        {
          name: "checkup",
          count: data.initial
        },
        {
          name: "repairing",
          count: data.repairing
        },
        {
          name: "repaired",
          count: data.finishedInitial
        }
      ];
      setBajet(() => item);
    }
  }, [isSuccess, data, isFetching]);
  const refrehs = useSelector((state: RootState) => state.refreshToUpade);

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
      tabBar={(props) => <CustomTopTab {...props} baget={bajet} />}
      screenOptions={{
        animationEnabled: true,
        sceneStyle: { backgroundColor: Colors.dark.background }
      }}
    >
      <Tab.Screen
        name="checkup"
        options={{ title: "چکاب اولیه" }}
        component={Checkup}
      />
      <Tab.Screen
        name="repairing"
        options={{ title: "تعمیر" }}
        component={RpairList}
      />
      <Tab.Screen
        name="repaired"
        options={{ title: "تعمیر شده ها" }}
        component={Repaired}
      />
    </Tab.Navigator>
  );
};

export default RLayout;

const styles = StyleSheet.create({});
