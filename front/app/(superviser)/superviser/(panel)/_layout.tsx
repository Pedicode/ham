import AnimationDrawePage from "@/components/AnimationDrawePage";
import HeaderUser from "@/components/Header";
import RightDrawer from "@/components/RightDrawer";
import CustomTabBar from "@/components/TabButton";
import Colors from "@/constants/Colors";
import { RootState } from "@/redux/store";

import { Tabs } from "expo-router";
import { useSelector } from "react-redux";

export default function Layout() {
  const profile = useSelector((state: RootState) => state.profile);
  const { isOpen } = useSelector((state: RootState) => state.drawer);

  return (
    <>
      {isOpen ? <RightDrawer /> : null}
      <AnimationDrawePage isOpen={isOpen}>
        {profile._id ? (
          <HeaderUser
            name={profile?.name}
            username={profile.uid.username}
            image={profile.imageprofile}
            setting={false}
          />
        ) : null}
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: Colors.dark.background
            }
          }}
          tabBar={(props) => <CustomTabBar {...props} />}
          initialRouteName="dashboard"
        >
          <Tabs.Screen
            name="customers"
            options={{
              title: "کاربران",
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
            name="setting"
            options={{
              title: "تنظیمات",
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
