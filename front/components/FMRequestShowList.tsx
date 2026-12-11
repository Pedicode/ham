import { Size } from "@/constants/Size";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
import Label from "./Label";
import RequestItemFleetShow from "./RequestItemFleetShow";

type Props = {
  backgroundColor: string;
  title: string;
  empty: string;
  data: any;
  action: (item: any) => void;
};

const FMRequestShowList = ({
  backgroundColor,
  title,
  empty,
  data,
  action
}: Props) => {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          width: "100%",
          justifyContent: "space-between"
        }}
      >
        <Label lable={`تعداد ${data?.length}`} type="subheader" />
        <Label lable={title} type="caption" stl={{ fontSize: 13 }} />
      </View>
      <View style={{ width: "100%", marginVertical: 5 }}>
        <FlatList
          data={data}
          horizontal
          style={{ flex: 1 }}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: 10
          }}
          ListEmptyComponent={() => (
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                paddingVertical: 10
              }}
            >
              <Label lable={empty} type="subheader" />
            </View>
          )}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item, index }) => {
            return (
              <RequestItemFleetShow
                key={item._id.toString()}
                item={item}
                index={index}
                backgroundColor={backgroundColor}
                action={action}
              />
            );
          }}
        />
      </View>
    </View>
  );
};

export default FMRequestShowList;

const styles = StyleSheet.create({
  container: {
    width: Size.mobile.width,
    alignItems: "flex-end"
  }
});
