import Colors from "@/constants/Colors";
import { ITechnicianDetails } from "@/interface/repair_item.interface";
import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Switch } from "react-native-paper";
import Avatar from "./Avatar";

type Props = {
  item: ITechnicianDetails;
  index: number;
  selected?: boolean;
  cordinate?: number;
  showDes?: boolean;
  switchHandle?: boolean;
  setSelectedTech?: React.Dispatch<React.SetStateAction<string>>;
};

const TechItemList = ({
  item,
  index,
  cordinate,
  selected = false,
  showDes = true,
  switchHandle = false,
  setSelectedTech
}: Props) => {
  const [select, setSelect] = useState(false);

  const toggleSwitch = () => {
    setSelect((previousState) => !previousState);
    if (switchHandle && setSelectedTech) {
      if (!select) setSelectedTech(() => `add_${item._id}`);
      else setSelectedTech(() => `remove_${item._id}`);
    }
  };
  useEffect(() => {
    setSelect(() => selected);
  }, [selected]);
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: select
            ? Colors.dark.machine_back_own
            : Colors.dark.background
        }
      ]}
    >
      <View style={{ alignItems: "flex-end" }}>
        <Avatar
          index={index}
          item={{
            imageprofile: item.imageprofile,
            name: `${item.filed}\n${item.description}`
          }}
          titile={item.name}
          cordinate={cordinate}
          type="row"
        />
      </View>

      {switchHandle ? (
        <Switch
          trackColor={{
            false: "#767577",
            true: "#0B9883"
          }}
          thumbColor={select ? "#f5dd4b" : "#520852ff"}
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleSwitch}
          value={select}
        />
      ) : null}
    </View>
  );
};

export default TechItemList;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginVertical: 2,
    backgroundColor: Colors.dark.background,
    borderRadius: 12,
    paddingHorizontal: 5,
    paddingVertical: 5
  }
});
