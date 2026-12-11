import Colors from "@/constants/Colors";
import { RepairRequestData } from "@/interface/fleet.interface";
import { getRTLStyle } from "@/ui/rtl";
import React from "react";
import {
  FlatList,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";
import Label from "./Label";
import RequestItemAction from "./RequestItemAction";

type Props = {
  items: RepairRequestData["requestRepairList"];
  children?: React.ReactNode;
  description: string;
  actionHandler: (item: any) => void;
};
const RequestItemsControl = ({
  items,

  children,
  description,

  actionHandler
}: Props) => {
  const height = useWindowDimensions().height;
  return (
    <View style={styles.container}>
      {children}
      <Label
        lable={description}
        type="caption"
        stl={{ paddingHorizontal: 10 }}
      />
      <View style={{ flex: 1, height: height * 0.7, paddingHorizontal: 10 }}>
        <FlatList
          data={items}
          keyExtractor={(item) => item._id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 100
          }}
          renderItem={({ item, index }) => {
            return (
              <TouchableOpacity
                onPress={() => actionHandler(item)}
                style={{
                  backgroundColor:
                    item.status && item.status === "disactive"
                      ? Colors.dark.error
                      : "#fff",
                  marginVertical: 5,
                  opacity: item.status && item.status === "disactive" ? 0.5 : 1,
                  paddingHorizontal: 10,
                  paddingVertical: 10,
                  borderRadius: 18
                }}
              >
                <RequestItemAction
                  key={item._id.toString()}
                  item={item}
                  index={index}
                />
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </View>
  );
};

export default RequestItemsControl;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    ...getRTLStyle()
  }
});
