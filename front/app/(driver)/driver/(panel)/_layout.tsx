import AnimationDrawePage from "@/components/AnimationDrawePage";
import HeaderUser from "@/components/Header";
import RightDrawer from "@/components/RightDrawer";
import Colors from "@/constants/Colors";
import { RootState } from "@/redux/store";

import { Stack } from "expo-router";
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
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              flex: 1,
              backgroundColor: Colors.dark.background
            }
          }}
          initialRouteName="dashboard"
        >
          <Stack.Screen name="dashboard" />
        </Stack>
      </AnimationDrawePage>
    </>
  );
}
