import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { getShadowStyle } from "@/ui/shadow";
import { router } from "expo-router";
import React from "react";
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle
} from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import Label from "../Label";
import AForm from "./AForm";
import Footer from "./Footer";
import Header from "./Header";

type Props = {
  style?: StyleProp<ViewStyle>;
};

const AuthForm = ({ style }: Props) => {
  const registeryHandler = () => {
    router.push("/(auth)/(registery)/registery/typeuser");
  };
  return (
    <View style={[styles.container, style]}>
      <Header
        title={`${TextContain.auth.login.title}-${TextContain.auth.login.hydroalvandemarkazi}`}
        sub_title={TextContain.auth.login.sub_title}
      />
      <View style={{ flex: 2 }}>
        <AForm login={TextContain.auth.login.login} />
      </View>

      <Animated.View
        entering={FadeInUp.duration(800).easing(Easing.ease)}
        style={{
          top: 100,
          justifyContent: "center",
          alignItems: "center",
          marginVertical: 10
        }}
      >
        <TouchableOpacity onPress={registeryHandler}>
          <Label
            type="caption"
            lable={TextContain.auth.login.registery}
            stl={{ color: Colors.dark.link }}
          />
        </TouchableOpacity>
      </Animated.View>
      <Footer animIndex={900} />
    </View>
  );
};

export default AuthForm;

const styles = StyleSheet.create({
  container: {
    height: 500,
    backgroundColor: Colors.dark.background,
    borderColor: Colors.dark.bordr_or,
    ...getShadowStyle(),
    borderBottomRightRadius: 120,
    borderTopRightRadius: 80,
    borderTopLeftRadius: 10,
    borderRightWidth: 4,
    borderStyle: "dashed",
    borderCurve: "continuous",
    paddingVertical: 40,
    paddingHorizontal: 30,
    overflow: "hidden",
    zIndex: 2
  }
});
