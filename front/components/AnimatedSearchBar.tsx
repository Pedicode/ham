import { Ionicons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  TextInputProps
} from "react-native";

interface AnimatedSearchBarProps extends TextInputProps {
  width?: number;
}

const AnimatedSearchBar: React.FC<AnimatedSearchBarProps> = ({
  width = 280,
  placeholder = "جستجو...",
  onChangeText,
  value
}) => {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value || "");
  const animatedWidth = useRef(new Animated.Value(50)).current;
  const animatedRadius = useRef(new Animated.Value(25)).current;

  const animateOpen = () => {
    Animated.parallel([
      Animated.timing(animatedWidth, {
        toValue: width,
        duration: 300,
        useNativeDriver: false
      }),
      Animated.timing(animatedRadius, {
        toValue: 10,
        duration: 300,
        useNativeDriver: false
      })
    ]).start(() => setOpen(true));
  };

  const animateClose = () => {
    Animated.parallel([
      Animated.timing(animatedWidth, {
        toValue: 50,
        duration: 300,
        useNativeDriver: false
      }),
      Animated.timing(animatedRadius, {
        toValue: 25,
        duration: 300,
        useNativeDriver: false
      })
    ]).start(() => setOpen(false));
  };

  const toggleSearch = () => {
    if (open) {
      setInputValue("");
      onChangeText?.("");
      animateClose();
    } else {
      animateOpen();
    }
  };

  const handleBlur = () => {
    if (inputValue.trim() === "") {
      animateClose();
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          width: animatedWidth,
          borderRadius: animatedRadius
        }
      ]}
    >
      {open && (
        <TextInput
          style={[styles.input, Platform.OS === "web" && { outlineWidth: 0 }]}
          placeholder={placeholder}
          value={inputValue}
          onChangeText={(text) => {
            setInputValue(text);
            onChangeText?.(text);
          }}
          onBlur={handleBlur}
          autoFocus
          returnKeyType="search"
        />
      )}
      <Pressable onPress={toggleSearch} style={styles.icon}>
        <Ionicons name="search" size={20} color="#000" />
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#fff",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#ddd"
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 0,
    marginRight: 8,
    fontFamily: "Shabnam"
  },
  icon: {
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center"
  }
});

export default AnimatedSearchBar;
