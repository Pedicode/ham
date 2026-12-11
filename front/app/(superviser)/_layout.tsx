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
            <Stack.Screen name="superviser/(panel)" />
            <Stack.Screen name="superviser/machine" />
            <Stack.Screen name="superviser/repairType" />
            <Stack.Screen name="superviser/learnServices" />
            <Stack.Screen name="superviser/learnPerformance" />
          </Stack>
        </ConnectSocket>
      </Permission>
    </SystemInitProvider>
  );
}
