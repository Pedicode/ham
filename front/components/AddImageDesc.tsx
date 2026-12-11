import Colors from "@/constants/Colors";
import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import Input from "./Input";

type Props = {
  item: any;
  setImageform: React.Dispatch<React.SetStateAction<any[]>>;
  showComment?: boolean;
};

const AddImageDesc = ({ item, setImageform, showComment = true }: Props) => {
  const [addDes, setAddDes] = useState(item.description);

  useEffect(() => {
    // به‌روزرسانی توضیحات در `setImageform`
    setImageform((prev) =>
      prev.map((img) =>
        img.uri === item.uri ? { ...img, description: addDes } : img
      )
    );
  }, [addDes]);
  const deleteItem = () => {
    setImageform((prev) => prev.filter((img) => img.uri !== item.uri));
  };
  return (
    <ScrollView>
      <View style={[styles.add_item]}>
        <View>
          <Image
            source={{ uri: item.uri }}
            style={{
              width: 70,
              height: 70
            }}
          />
          <TouchableOpacity
            style={{ position: "absolute", top: 0, left: 0 }}
            onPress={deleteItem}
          >
            <Image
              source={require("../assets/images/delete_circle.png")}
              style={{
                width: 30,
                height: 30
              }}
            />
          </TouchableOpacity>
        </View>
        <View style={{ width: "90%" }}>
          {showComment ? (
            <Input
              value={addDes}
              valueState={setAddDes}
              placeHolder={"توضیحات"}
              iconName={"comment-processing-outline"}
              autoFocus={false}
              selectTextOnFocus={false}
              multiline={true}
              numberOfLines={4}
              autoCapitalize="none"
              textAlign="right"
              style={{ borderRadius: 0, borderWidth: 0 }}
            />
          ) : null}
        </View>
      </View>
    </ScrollView>
  );
};

export default AddImageDesc;

const styles = StyleSheet.create({
  add_item: {
    width: "auto",
    height: "auto",
    backgroundColor: Colors.dark.background,
    justifyContent: "space-between",
    flexDirection: "row-reverse",
    marginVertical: 2
  }
});
