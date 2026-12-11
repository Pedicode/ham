import AnimationDrawePage from "@/components/AnimationDrawePage";
import HeaderUser from "@/components/Header";
import RightDrawer from "@/components/RightDrawer";
import CustomTabBar from "@/components/TabButton";
import Colors from "@/constants/Colors";
import { RootState } from "@/redux/store";
import { useGetAmarFleetQuery } from "@/services/fleetApi";
import { Tabs, usePathname } from "expo-router";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function TabLayout() {
  const profile = useSelector((state: RootState) => state.profile);
  const path = usePathname();
  const { isOpen } = useSelector((state: RootState) => state.drawer);

  const { data, isSuccess, isFetching, error } = useGetAmarFleetQuery();
  const [bajet, setBajet] = useState<any>();
  useEffect(() => {
    if (isSuccess && data) {
      const item = [{ name: "repairs", count: data.totalCount }];
      setBajet(() => item);
    }
  }, [isSuccess, data, isFetching]);

  return (
    <>
      {isOpen ? <RightDrawer /> : null}
      <AnimationDrawePage isOpen={isOpen}>
        {profile &&
        ![
          "/fleetmanager/repairs",
          "/fleetmanager/repairs/repairing",
          "/fleetmanager/repairs/dreleviryFleet",
          "/fleetmanager/repairs/drelevired",
          "/fleetmanager/repairs/drivers",
          "/fleetmanager/repairs/events"
        ].includes(path) ? (
          <HeaderUser
            name={`${profile.workshop}`}
            username={`${profile.uid.username} - کاربر ${profile?.name}`}
            image={profile.imageprofile ? profile.imageprofile : profile.logo}
            setting={true}
          />
        ) : null}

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
            name="machines"
            options={{
              title: "ماشن ها",
              sceneStyle: {
                backgroundColor: Colors.dark.background
              }
            }}
          />
          <Tabs.Screen
            name="units"
            options={{
              title: "واحد ها",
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
            name="drivers"
            options={{
              title: "راننده ها",
              sceneStyle: {
                backgroundColor: Colors.dark.background
              }
            }}
          />
          <Tabs.Screen
            name="repairs"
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
