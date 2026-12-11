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
            <Stack.Screen name="driver/(machine)" />
            <Stack.Screen name="driver/(panel)" />
            <Stack.Screen name="driver/servicelearning" />
            <Stack.Screen name="driver/performanclearning" />
            <Stack.Screen name="driver/carwash" />
            <Stack.Screen name="driver/chaingOil" />
            <Stack.Screen name="driver/gas" />
            <Stack.Screen name="driver/report" />
          </Stack>
        </ConnectSocket>
      </Permission>
    </SystemInitProvider>
  );
}
