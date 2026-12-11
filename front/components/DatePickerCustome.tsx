import DateTimePicker from "@react-native-community/datetimepicker";
import React from "react";
import { Platform, View } from "react-native";

type Props = {
  setDate: React.Dispatch<React.SetStateAction<Date>>;
  date: Date;
  mode?: "date" | "datetime" | "time";
  open: boolean;
  onClose?: () => void; // optional, can be used to hide picker externally
};

const DatePickerCustome = ({
  date,
  setDate,
  mode = "time",
  open,
  onClose
}: Props) => {
  const onChange = (_event: any, selectedDate?: Date) => {
    if (selectedDate) setDate(selectedDate);
    if (Platform.OS === "android" && onClose) {
      onClose(); // on Android, picker auto-closes
    }
  };

  if (!open) return null;

  return (
    <View>
      <DateTimePicker
        value={date}
        mode={mode}
        is24Hour={true}
        display={Platform.OS === "ios" ? "spinner" : "default"}
        onChange={onChange}
      />
    </View>
  );
};

export default DatePickerCustome;
