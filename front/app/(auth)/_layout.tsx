import Colors from "@/constants/Colors";
import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { flex: 1, backgroundColor: Colors.dark.background }
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="modal" options={{ presentation: "modal" }} />
      <Stack.Screen name="initial" />
      <Stack.Screen name="account" />
      <Stack.Screen name="(registery)" />
    </Stack>
  );
}
