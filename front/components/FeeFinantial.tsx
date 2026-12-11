import Colors from "@/constants/Colors";
import { useGetFeeQuery } from "@/services/driverApi";
import { formatCurrencyIRR } from "@/ui/encrypt";
import React from "react";
import { StyleSheet, View } from "react-native";
import Label from "./Label";
import Loader from "./Loader";

type Props = {
  idr: string;
};

const FeeFinantial = ({ idr }: Props) => {
  const { data, isLoading } = useGetFeeQuery({ idr });
  return (
    <View style={{ paddingHorizontal: 20, paddingVertical: 20 }}>
      {isLoading && <Loader />}
      <View style={styles.row}>
        <Label lable="هزینه لوازم" type="subheader" stl={{ fontSize: 16 }} />
        <Label
          lable={formatCurrencyIRR(data ? data.feeEquempment : "0")}
          type="subheader"
          stl={{ fontSize: 16 }}
        />
      </View>
      <View style={styles.row}>
        <Label lable="هزینه تعمیر" type="subheader" stl={{ fontSize: 16 }} />
        <Label
          lable={formatCurrencyIRR(data ? data.feeRepairing : "0")}
          type="subheader"
          stl={{ fontSize: 16 }}
        />
      </View>
      <View style={styles.row}>
        <Label
          lable="جمع کل"
          type="caption"
          stl={{ color: Colors.dark.active, fontSize: 16 }}
        />
        <Label
          lable={formatCurrencyIRR(
            data ? +data.feeRepairing + +data.feeEquempment : "0"
          )}
          stl={{ color: Colors.dark.active, fontSize: 16 }}
          type="caption"
        />
      </View>
    </View>
  );
};

export default FeeFinantial;

const styles = StyleSheet.create({
  row: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10
  }
});
