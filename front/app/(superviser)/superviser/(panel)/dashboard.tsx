import AdminChart from "@/components/charts/AdminChart";
import ConnectionSoket from "@/components/ConnectionSoket";
import Panel from "@/components/Panel";
import UsersAdmin from "@/components/UsersAdmin";
import { getRTLStyle } from "@/ui/rtl";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";

type Props = {};

const Dashboard = (props: Props) => {
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === "web";
  const isWebMobile = isWeb && width < 800;
  const panelSize = isWebMobile ? width : isWeb ? width / 3 - 20 : width;

  return (
    <ScrollView
      horizontal={isWeb && !isWebMobile ? true : false}
      style={{ marginTop: 40 }}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        gap: 10,
        ...getRTLStyle()
      }}
    >
      <Panel
        panelSize={panelSize}
        label="وضعیت ارتباط"
        icon={"access-point-network"}
      >
        <ConnectionSoket />
      </Panel>
      <Panel panelSize={panelSize} label="کاربران" icon={"account-question"}>
        <UsersAdmin />
      </Panel>
      <Panel panelSize={panelSize} label="گزارشات" icon={"chart-arc"}>
        <View>
          <AdminChart />
        </View>
      </Panel>
    </ScrollView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({});
