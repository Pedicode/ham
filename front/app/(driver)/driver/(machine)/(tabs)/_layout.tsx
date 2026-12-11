import MachinDriverHeader from "@/components/MachinDriverHeader";
import CustomTabBar from "@/components/TabButton";
import Colors from "@/constants/Colors";
import { Tabs, useLocalSearchParams } from "expo-router";
import { View } from "react-native";

export default function TabLayout() {
  const { mycar } = useLocalSearchParams<{ mycar: string }>();

  return (
    <View style={{ flex: 1 }}>
      <MachinDriverHeader idm={mycar} />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: Colors.dark.background
          }
        }}
        tabBar={(props) => <CustomTabBar {...props} />}
      >
        <Tabs.Screen
          name="[mycar]/index"
          initialParams={{ mycar }}
          options={{
            title: "ماشین من",
            sceneStyle: {
              backgroundColor: Colors.dark.background
            }
          }}
        />
        <Tabs.Screen
          name="[mycar]/repair"
          initialParams={{ mycar }}
          options={{
            title: "تعمیرات",
            sceneStyle: {
              backgroundColor: Colors.dark.background
            }
          }}
        />
        <Tabs.Screen
          name="[mycar]/request"
          initialParams={{ mycar }}
          options={{
            title: "درخواست",
            sceneStyle: {
              backgroundColor: Colors.dark.background
            }
          }}
        />
        <Tabs.Screen
          name="[mycar]/alarms"
          initialParams={{ mycar }}
          options={{
            title: "هشدار تعویض",
            sceneStyle: {
              backgroundColor: Colors.dark.background
            }
          }}
        />
      </Tabs>
    </View>
  );
}
