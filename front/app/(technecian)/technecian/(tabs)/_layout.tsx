import AnimationDrawePage from "@/components/AnimationDrawePage";
import HeaderUser from "@/components/Header";
import RightDrawer from "@/components/RightDrawer";
import CustomTabBar from "@/components/TabButton";
import Colors from "@/constants/Colors";
import { RootState } from "@/redux/store";
import { useCartableAmarQuery } from "@/services/technecianApi";
import { Tabs, usePathname } from "expo-router";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
const rout = ["accounting", "dashboard"];
export default function TabLayout() {
  const profile = useSelector((state: RootState) => state.profile);
  const { isOpen } = useSelector((state: RootState) => state.drawer);
  const { data, refetch, isSuccess, isFetching } = useCartableAmarQuery();
  const path = usePathname();
  const [bajet, setBajet] = useState<any>();
  useEffect(() => {
    if (isSuccess && data) {
      const item = [
        {
          name: "repairment",
          count: +data.initial + +data.repairing
        }
      ];
      setBajet(() => item);
    }
  }, [isSuccess, data, isFetching]);
  return (
    <>
      {isOpen ? <RightDrawer /> : null}
      <AnimationDrawePage isOpen={isOpen}>
        {profile && rout.includes(path.split("/")[2]) && (
          <HeaderUser
            name={profile?.name}
            username={profile.uid.username}
            image={profile.imageprofile}
            setting={path.includes("technecian") ? false : true}
          />
        )}
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: Colors.dark.background
            }
          }}
          tabBar={(props) => <CustomTabBar {...props} baget={bajet} />}
          initialRouteName="repairment"
        >
          <Tabs.Screen
            name="repairment"
            options={{
              title: "تعمیرات",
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
        </Tabs>
      </AnimationDrawePage>
    </>
  );
}
