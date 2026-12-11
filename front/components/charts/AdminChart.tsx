import { Size } from "@/constants/Size";
import { IUserAmar } from "@/interface/admin.t";
import { useGetUserAmarQuery } from "@/services/adminApi";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import Pie3D from "./Pie3D";

type Props = {};

const descript = [
  { text: "راننده", color: "#BB00B8" },
  { text: "تعمیرگاه", color: "#6D00F1" },
  { text: "سازمان", color: "#4567F1" },
  { text: "تکنسین", color: "#2300F1" }
];
const AdminChart = (props: Props) => {
  const { data } = useGetUserAmarQuery(undefined, {
    pollingInterval: 5000
  });
  const [dataChart, setDataChart] = useState<any[]>([]);
  type RoleCounts = Record<string, number>;

  function generatePieData(roleCounts: IUserAmar) {
    const colors = [
      "#177AD5",
      "#79D2DE",
      "#ED6665",
      "#F2B035",
      "#7BC950",
      "#9B59B6",
      "#34495E"
    ]; // Add or customize colors as needed

    const total = Object.values(roleCounts).reduce((sum, val) => sum + val, 0);

    return Object.entries(roleCounts).map(([role, count], idx) => {
      const percent = ((count / total) * 100).toFixed(0);
      return {
        value: count,
        color: colors[idx % colors.length],
        text: `${percent}%`,
        role // optional: to know which slice belongs to which role
      };
    });
  }

  useEffect(() => {
    if (data) {
      setDataChart(generatePieData(data));
    }
  }, [data]);

  return (
    <View
      style={[
        styles.container,
        {
          minWidth: Size.mobile.width
        }
      ]}
    >
      <Pie3D pieData={dataChart} />
    </View>
  );
};

export default AdminChart;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  group: {
    flexDirection: "row",
    justifyContent: "space-between"
  }
});
