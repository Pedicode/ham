import Colors from "@/constants/Colors";
import {
  IAcceptFormMachin,
  ResultOfAccept
} from "@/interface/request.interface";
import { getRTLStyle } from "@/ui/rtl";
import React, { useEffect, useState } from "react";
import { FlatList, ScrollView, StyleSheet, View } from "react-native";
import ImageGellary from "./ImageGellary";
import Label from "./Label";

type Props = {
  acceptForm: IAcceptFormMachin;
  type: "in" | "out";
};

const InitialForm = ({ acceptForm, type }: Props) => {
  const [data, setData] = useState<ResultOfAccept[]>([]);
  useEffect(() => {
    acceptForm.result &&
      setData(acceptForm.result.filter((item) => item.type === type));
  }, [acceptForm]);
  return (
    <ScrollView style={styles.container}>
      {acceptForm && (
        <View style={styles.formAccept}>
          <View>
            {acceptForm?.media ? (
              <ImageGellary
                height={100}
                width={100}
                images={acceptForm.media}
                title="تصاویر ماشین"
              />
            ) : null}
          </View>

          <FlatList
            data={data}
            renderItem={({ item, index }) => {
              return (
                <View style={{ marginVertical: 5 }}>
                  <View
                    style={{
                      flexDirection: "row",
                      gap: 5,
                      justifyContent: "space-between"
                    }}
                  >
                    <Label
                      lable={item.title}
                      type="caption"
                      stl={{ fontSize: 16 }}
                    />
                    <Label
                      lable={item.status}
                      type="caption"
                      stl={{
                        fontSize: 16,
                        color:
                          item.status === "ok"
                            ? Colors.dark.active
                            : item.status === "ch"
                            ? Colors.dark.error
                            : item.status === "re"
                            ? Colors.dark.blue_icon
                            : "#000"
                      }}
                    />
                  </View>
                  {item.description && (
                    <Label
                      lable={item.description}
                      type="subheader"
                      stl={{ fontSize: 16 }}
                    />
                  )}
                </View>
              );
            }}
            keyExtractor={(item) => item._id}
          />
        </View>
      )}
    </ScrollView>
  );
};

export default InitialForm;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 10
  },
  formAccept: {
    width: "100%",

    ...getRTLStyle()
  }
});
