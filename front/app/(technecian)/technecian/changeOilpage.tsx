import ChangeOilComponent from "@/components/ChangeOilComponent";
import HeaderBack from "@/components/HeaderBack";
import ShowPelack from "@/components/ShowPelack";
import { IChangeOilRecord } from "@/interface/technecian";
import { RootState } from "@/redux/store";
import React from "react";
import { StyleSheet, View } from "react-native";
import { useSelector } from "react-redux";

type Props = {};

const changeOilpage = (Props: Props) => {
  const data: IChangeOilRecord = useSelector(
    (state: RootState) => state.changeOil
  );
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={{ width: 240 }}>
          <ShowPelack
            pelack={data.pelack}
            style={{ top: 0, borderLeftWidth: 0, borderRightWidth: 0 }}
          />
        </View>
      </HeaderBack>
      <ChangeOilComponent
        data={data}
        latestOperationDate={data.latestOperationDate || ""}
      />
    </View>
  );
};

export default changeOilpage;

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
