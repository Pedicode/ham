import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import Button from "./Buttom";
import PersianDatePicker from "./DataPicker";

type Props = {
  submit: (date: string) => void;
  isLoading: boolean;
};

const AddDateForm = ({ submit, isLoading }: Props) => {
  const [selectedDate, setSelectedDate] = useState("");

  return (
    <View style={styles.contain}>
      <View style={{ top: -30 }}>
        <PersianDatePicker
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
        />
      </View>
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Button
          title={"ثبت"}
          onPress={() => submit(selectedDate)}
          style={{
            top: -10,
            borderRadius: 13
          }}
          loader={isLoading}
        />
      </View>
    </View>
  );
};

export default AddDateForm;

const styles = StyleSheet.create({
  contain: {
    width: "100%",
    height: 100,
    paddingHorizontal: 20
  }
});
