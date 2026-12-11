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
            <Stack.Screen name="repairmanager/(tabs)" />

            <Stack.Screen name="repairmanager/requestpage" />

            <Stack.Screen name="repairmanager/checklistreader" />
            <Stack.Screen name="repairmanager/repairingworkshop" />
            <Stack.Screen name="repairmanager/accept" />
            <Stack.Screen name="repairmanager/changeOilpage" />
            <Stack.Screen name="repairmanager/visitperioud" />
            <Stack.Screen name="repairmanager/acceptmachin" />
            <Stack.Screen name="repairmanager/addArchive" />
            <Stack.Screen name="repairmanager/carwashdetailsreader" />
            <Stack.Screen name="repairmanager/inPersonAdmission" />
            <Stack.Screen name="repairmanager/services/carwash" />
            <Stack.Screen name="repairmanager/services/changeoil" />
            <Stack.Screen name="repairmanager/showrequestdetails" />
            <Stack.Screen name="repairmanager/listOfrepairCustomer" />
            <Stack.Screen name="repairmanager/detailofmachine" />
          </Stack>
        </ConnectSocket>
      </Permission>
    </SystemInitProvider>
  );
}
