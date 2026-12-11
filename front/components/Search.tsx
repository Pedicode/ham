import React, { useEffect, useState } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import Input from "./Input";

type Props = {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  styleView?: StyleProp<ViewStyle>;
  onSearch: (query: string) => void; // تابعی که بعد از دیباونس اجرا می‌شود
};

const SearchPanel = ({
  searchQuery,
  setSearchQuery,
  onSearch,
  styleView
}: Props) => {
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(debouncedQuery);
    }, 500); // ← زمان تأخیر (ms)

    return () => clearTimeout(timeout); // پاک‌سازی تایمر قبلی هنگام تایپ جدید
  }, [debouncedQuery]);

  return (
    <View style={[{ width: "100%", marginVertical: 10 }, styleView]}>
      <Input
        value={searchQuery}
        valueState={(val) => {
          setSearchQuery(val);
          setDebouncedQuery(val); // مقدار واردشده را به دیباونس بده
        }}
        placeHolder={"جستجو"}
        iconName={"binoculars"}
        autoFocus={false}
        keyboardType="default"
        autoCapitalize={"none"}
        errorType={"none"}
        maxLength={100}
        textAlign={"right"}
      />
    </View>
  );
};

export default SearchPanel;

const styles = StyleSheet.create({});
