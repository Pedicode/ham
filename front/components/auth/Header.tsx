import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  FadeInRight,
  FadeInUp
} from "react-native-reanimated";

type Props = {
  title: string;
  sub_title: string;
};

const Header = ({ title, sub_title }: Props) => {
  return (
    <View style={styles.header_title}>
      <Animated.Image
        entering={FadeInRight.duration(180).easing(Easing.ease)}
        source={require("@/assets/images/ham.png")}
        style={styles.image}
      />

      <View>
        <Animated.Text
          entering={FadeInUp.delay(200).easing(Easing.ease)}
          style={styles.title}
        >
          {title.split("-")[0]}
          <Text style={styles.sub_title}>({title.split("-")[1]})</Text>
        </Animated.Text>
        <Animated.Text
          entering={FadeInUp.delay(300).easing(Easing.ease)}
          style={[
            styles.sub_title,
            {
              top: -10,
              right: 10
            }
          ]}
        >
          {sub_title}
        </Animated.Text>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  image: {
    width: 90,
    height: 53
  },
  header_title: {
    flexDirection: "row"
  },
  title: {
    fontSize: 28,
    fontFamily: "Shabnam-Bold",
    top: -10,
    color: Colors.dark.title
  },
  sub_title: {
    fontFamily: "Shabnam-Light",
    fontSize: Size.mobile.font.subtitle,
    color: Colors.dark.title,
    maxWidth: Size.mobile.auth.size_sub_title,
    top: 1,
    width: "80%"
  }
});
