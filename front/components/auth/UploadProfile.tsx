import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import * as ImagePicker from "expo-image-picker";

import { getShadowStyle } from "@/ui/shadow";
import Animated, { Easing, SlideInUp } from "react-native-reanimated";
type Props = {
  setImage: React.Dispatch<React.SetStateAction<string | null>>;
  image: string | null;
  setImageform?: React.Dispatch<any>;
  title?: string;
};

const UploadProfile = ({
  setImage,
  image,
  setImageform,
  title = TextContain.uploads.profile
}: Props) => {
  const imagePickerHandler = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1
    });

    if (!result.canceled) {
      setImageform &&
        setImageform({
          name: result.assets[0].fileName,
          type: result.assets[0].mimeType,
          uri:
            Platform.OS === "ios"
              ? result.assets[0].uri.replace("file://", "")
              : result.assets[0].uri
        });
      setImage(result.assets[0].uri);
    }
  };
  return (
    <Animated.View entering={SlideInUp.duration(1000).easing(Easing.ease)}>
      <TouchableOpacity activeOpacity={0.9} onPress={imagePickerHandler}>
        <LinearGradient
          colors={["#F58529", "#DD2A7B", "#8134AF", "#515BD4"]}
          style={styles.border_circle}
        >
          <View style={styles.inner_circle}>
            {image ? (
              <Image source={{ uri: image }} style={styles.image} />
            ) : (
              <>
                <FontAwesome6
                  name="image"
                  size={30}
                  color={Colors.dark.icon_input}
                />
                <Text style={styles.text}>{title}</Text>
              </>
            )}
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default UploadProfile;

const styles = StyleSheet.create({
  border_circle: {
    width: 130,
    height: 120,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    ...getShadowStyle()
  },
  inner_circle: {
    backgroundColor: Colors.dark.input_back,
    width: 125,
    height: 125,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center"
  },
  image: {
    width: 125,
    height: 125,
    borderRadius: 100
  },
  text: {
    color: Colors.dark.icon_input,
    fontSize: 12,
    marginTop: 10,
    fontFamily: "Shabnam-Light"
  }
});
