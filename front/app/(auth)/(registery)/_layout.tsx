import Footer from "@/components/auth/Footer";
import Colors from "@/constants/Colors";
import { Stack, usePathname } from "expo-router";
import { View } from "react-native";

export default function Layout() {
  const path = usePathname();

  return (
    <View style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { flex: 1, backgroundColor: Colors.dark.background }
        }}
      >
        <Stack.Screen name="registery/typeuser" />
        <Stack.Screen name="registery/reg_repairman" />
        <Stack.Screen name="registery/reg_organization" />
        <Stack.Screen name="registery/reg_deriver" />
        <Stack.Screen name="registery/req_technicians" />
      </Stack>
      <View
        style={{
          bottom: 20,
          width: "100%",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1
        }}
      >
        <Footer animIndex={900} stl={{ top: 0 }} path={path} />
      </View>
    </View>
  );
}
