import React, { useState } from "react";
import { StyleSheet, Switch, View } from "react-native";
import Avatar from "./Avatar";

type Props = {
  item: any;
  index: number;
  status: boolean;
  statausAction: (idm: string, status: boolean) => void;
};

const ActiveDisactiveAvatar = ({
  item,
  index,
  status,
  statausAction
}: Props) => {
  const [active, setActive] = useState(status);
  const [run, setRun] = useState(false);
  const toggleSwitch = () => {
    setActive((previousState) => {
      statausAction(item._id, active);
      return !previousState;
    });
    setRun((previousState) => !previousState);
  };

  return (
    <View style={{ flexBasis: "50%" }}>
      <Avatar
        key={item._id!.toString()}
        item={{
          imageprofile: item.machineID.image || "",
          name: `${item.machineID.type}/${item.machineID.typeMachein} ${item.machineID.description} مدل ${item.machineID.model}`
        }}
        index={index}
        numberOfLines={1}
        titile={`${item.pelack[3]} ${item.pelack[2]}${item.pelack[1]} ${item.pelack[0]}`}
        type="row"
        style={{
          textAlign: "right",
          lineHeight: 20,
          fontSize: 15
        }}
        styleLabels={{
          flex: 1
        }}
        styleContainer={{
          alignItems: "center"
        }}
        styleText={{ flexBasis: "60%" }}
        cordinate={50}
      >
        <Switch
          trackColor={{
            false: "#767577",
            true: "#0B9883"
          }}
          style={{ justifyContent: "flex-start", alignItems: "flex-start" }}
          thumbColor={active ? "#f5dd4b" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleSwitch}
          value={active}
        />
      </Avatar>
    </View>
  );
};

export default ActiveDisactiveAvatar;

const styles = StyleSheet.create({});
