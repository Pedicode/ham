import Colors from "@/constants/Colors";
import { getShadowStyle } from "@/ui/shadow";
import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Label from "./Label";
type Props = {
  menuList: any[];
  curentTab: number;
  setCurrentTab: React.Dispatch<React.SetStateAction<number>>;
};
const ITEM_SIZE = 60;
const HANDEL_SIZE = 60;
const TabMenu = ({ setCurrentTab, curentTab, menuList }: Props) => {
  return (
    <ScrollView
      horizontal
      style={styles.container}
      showsHorizontalScrollIndicator={false}
    >
      {menuList.map((item, index) => {
        const isFocused = item.isFocus ? item.isFocus : index === curentTab;
        return (
          <TouchableOpacity
            key={`tab_${item.id}_${index}`}
            disabled={item.disbale}
            onPress={() => {
              setCurrentTab(index);
              menuList.forEach((item) => {
                if (item.isFocus !== undefined) {
                  delete item.isFocus;
                }
              });
            }}
            style={{
              width: ITEM_SIZE,
              justifyContent: "center",
              alignItems: "center",
              height: 50,
              ...getShadowStyle(),
              borderTopLeftRadius: 8,
              borderTopRightRadius: 8,
              backgroundColor: isFocused
                ? Colors.dark.card.color2
                : "transparent",
            }}
          >
            {item.icon ? (
              <Icon
                name={item.icon}
                size={24}
                color={isFocused ? Colors.dark.header : Colors.dark.sub_title}
              />
            ) : null}
            {item.baget ? (
              <View style={styles.baget}>
                <Text style={{ fontSize: 9, fontWeight: "bold" }}>
                  {item.baget.toString()}
                </Text>
              </View>
            ) : null}
            <Label
              lable={item.title}
              type={isFocused ? "caption" : "subheader"}
              stl={{ fontSize: 16 }}
            />
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default TabMenu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    position: "relative",
  },
  handle: {
    width: HANDEL_SIZE,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.dark.header,
    position: "absolute",
    bottom: -10,
  },
  baget: {
    position: "absolute",
    width: 20,
    height: 20,
    top: -8,
    left: 0,
    backgroundColor: Colors.dark.card.color1,
    borderRadius: 50,
    ...getShadowStyle(),

    justifyContent: "center",
    alignItems: "center",
  },
});
