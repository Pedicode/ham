import React, { useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import Label from "./Label";

const formatTime24 = (date: Date) => {
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
};

type Props = {
  setTime: React.Dispatch<React.SetStateAction<Date>>;
  time: Date;
};
export default function TimeInput({ setTime, time }: Props) {
  const [isPickerVisible, setPickerVisible] = useState(false);

  const handleConfirm = (selectedTime: Date) => {
    setPickerVisible(false);
    setTime(selectedTime);
  };

  const formattedTime = formatTime24(time);

  return (
    <View>
      <Label lable={"AM = صبح تا ۱۲:۰۰"} type="subheader" />
      <Label lable={"PM = ظهر تا ۱۲:۲۴"} type="subheader" />
      {/* موبایل */}
      {Platform.OS !== "web" && (
        <>
          <Pressable
            onPress={() => setPickerVisible(true)}
            style={{
              borderWidth: 1,
              borderRadius: 8,
              padding: 12,
              borderColor: "#aaa"
            }}
          >
            <Text>{formattedTime}</Text>
          </Pressable>

          <DateTimePickerModal
            isVisible={isPickerVisible}
            mode="time"
            onConfirm={handleConfirm}
            onCancel={() => setPickerVisible(false)}
            is24Hour={true}
            locale="fa-IR"
          />
        </>
      )}

      {/* وب */}
      {Platform.OS === "web" && (
        <>
          <input
            type="time"
            value={formattedTime}
            onChange={(e) => {
              const [h, m] = e.target.value.split(":").map(Number);
              const newTime = new Date();
              newTime.setHours(h);
              newTime.setMinutes(m);
              setTime(newTime);
            }}
            style={{
              padding: 12,
              fontSize: 16,
              textAlign: "left",
              border: "1px solid #aaa",
              borderRadius: 8
            }}
          />
        </>
      )}
    </View>
  );
}
