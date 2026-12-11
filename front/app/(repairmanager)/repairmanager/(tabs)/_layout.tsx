import CustomTabBar from "@/components/TabButton";
import Colors from "@/constants/Colors";
import { Tabs } from "expo-router";

import AnimationDrawePage from "@/components/AnimationDrawePage";
import RightDrawer from "@/components/RightDrawer";
import { RootState } from "@/redux/store";
import { useAmarRepairMnagerQuery } from "@/services/repairmangApi";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function TabLayout() {
  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  const { isOpen } = useSelector((state: RootState) => state.drawer);
  const { data, error, isSuccess, isFetching, refetch } =
    useAmarRepairMnagerQuery(undefined, {
      pollingInterval: 20000
    });

  const [bajet, setBajet] = useState<any>();

  useEffect(() => {
    if (isSuccess && data) {
      const item = [
        { name: "repairment", count: +data.repairing + data.finished_repairing }
      ];
      setBajet(() => item);
    }
  }, [isSuccess, data, isFetching]);
  useEffect(() => {
    if (
      refrehs.isRefresh &&
      ["botoomRefresh", "refetch_repairing"].includes(refrehs.message)
    ) {
      refetch();
    }
  }, [refrehs]);

  return (
    <>
      {isOpen ? <RightDrawer /> : null}
      <AnimationDrawePage isOpen={isOpen}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: Colors.dark.background
            }
          }}
          tabBar={(props) => <CustomTabBar {...props} baget={bajet} />}
          initialRouteName="dashboard"
        >
          <Tabs.Screen
            name="reports"
            options={{
              title: "گزارشات",
              sceneStyle: {
                backgroundColor: Colors.dark.background
              }
            }}
          />
          <Tabs.Screen
            name="dashboard"
            options={{
              title: "داشبورد",
              sceneStyle: {
                backgroundColor: Colors.dark.background
              }
            }}
          />
          <Tabs.Screen
            name="technecianpage"
            options={{
              title: "تکنسین",
              sceneStyle: {
                backgroundColor: Colors.dark.background
              }
            }}
          />
          <Tabs.Screen
            name="repairment"
            options={{
              title: "تعمیرات",
              sceneStyle: {
                backgroundColor: Colors.dark.background
              }
            }}
          />
        </Tabs>
      </AnimationDrawePage>
    </>
  );
}
