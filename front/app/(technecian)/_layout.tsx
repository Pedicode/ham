import ConnectSocket from "@/components/ConnectSocket";
import Permission from "@/components/Permission";
import SystemInitProvider from "@/components/SystemInitProvider";
import Colors from "@/constants/Colors";
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <SystemInitProvider>
      <Permission>
        <ConnectSocket>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                flex: 1,
                backgroundColor: Colors.dark.background
              }
            }}
          >
            <Stack.Screen name="technecian/(tabs)" />
            <Stack.Screen name="technecian/(carwash)" />
            <Stack.Screen name="technecian/checupitem" />
            <Stack.Screen name="technecian/repaircontroller" />
            <Stack.Screen name="technecian/changeOilpage" />
            <Stack.Screen name="technecian/addChangeOil" />
          </Stack>
        </ConnectSocket>
      </Permission>
    </SystemInitProvider>
  );
}
