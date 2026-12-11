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
            <Stack.Screen name="fleetmanager/(tabs)" />
            <Stack.Screen name="fleetmanager/requestpage" />
            <Stack.Screen name="fleetmanager/checkupFleeter" />
            <Stack.Screen name="fleetmanager/detailsrepair" />
            <Stack.Screen name="fleetmanager/detailofmachine" />
            <Stack.Screen name="fleetmanager/unitsMachies" />
            <Stack.Screen name="fleetmanager/gas" />
            <Stack.Screen name="fleetmanager/report" />
            <Stack.Screen name="fleetmanager/listreport" />
            <Stack.Screen name="fleetmanager/listgas" />
          </Stack>
        </ConnectSocket>
      </Permission>
    </SystemInitProvider>
  );
}
