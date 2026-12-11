import { StyleSheet, View } from "react-native";
import React from "react";
import CornerButton from "./CornerButton";
import { router } from "expo-router";
import { useUpdateStatusRequestItemMutation } from "@/services/fleetApi";
import { Activiation } from "@/interface/repair_item.interface";

type Props = {
  acceptHandler: (idm: string, status: string) => void;
  disAcceptHandler: (idm: string, status: string) => void;
  id: string;
};

const AccpetAction = ({ disAcceptHandler, acceptHandler, id }: Props) => {
  return (
    <View style={styles.container}>
      <CornerButton
        image={require("@/assets/images/accept.png")}
        title={`تایید`}
        onPress={() => acceptHandler(id, Activiation.ACTIVE)}
      />
      <CornerButton
        image={require("@/assets/images/disactive.png")}
        title={`عدم تایید`}
        onPress={() => disAcceptHandler(id, Activiation.DISACTIVE)}
      />
    </View>
  );
};

export default AccpetAction;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    paddingVertical: 20,
    flexDirection: "row",
    justifyContent: "space-between"
  }
});
