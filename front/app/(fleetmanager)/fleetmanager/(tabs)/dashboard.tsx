import { Size } from "@/constants/Size";
import React from "react";
import {
  I18nManager,
  Platform,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

import FleetDashboarMobile from "@/components/FleetDashboarMobile";
import WebFleetManagerHome from "@/components/WebFleetManagerHome";

type Props = {};
I18nManager.forceRTL(true);
I18nManager.allowRTL(true);
const Home = (props: Props) => {
  const { width } = useWindowDimensions();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {Platform.OS === "web" && width >= 1000 && <WebFleetManagerHome />}
      {Platform.OS === "web" && width <= 1000 && <FleetDashboarMobile />}
      {Platform.OS !== "web" && <FleetDashboarMobile />}
    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    paddingTop: Platform.OS !== "web" ? 40 : 0,
    height: Size.mobile.height - 200,
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
});
