import Colors from "@/constants/Colors";
import { setNotification } from "@/redux/slices/notification.slice";
import { useFinishCarwashMutation } from "@/services/technecianApi";
import { getRTLStyle } from "@/ui/rtl";
import { displayError } from "@/util/errror_api";
import { uriToBlob } from "@/util/uri";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Addmedia from "./Addmedia";
import Button from "./Buttom";
import Label from "./Label";
import ShowPelack from "./ShowPelack";

type Props = {
  pelack: string[];
  _id: string;
  idOperation: string;
  startTime: string;
};

const FinishCarWash = ({ pelack, _id, idOperation, startTime }: Props) => {
  const [imageform, setImageform] = useState<any[]>([]);
  const dispatch = useDispatch();
  const [
    finishCarwashMutation,
    { isError, isLoading, isSuccess, reset, error }
  ] = useFinishCarwashMutation({ fixedCacheKey: "carwash-update" });
  const onSubmit = async () => {
    if (imageform.length === 0) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا تصاویر قبل از شستشو را اضافه کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "تصاویر قبل از شستشو"
        })
      );
      return null;
    }
    let newMeda: any[] = [];
    let fileBlob: any;
    const formData = new FormData();
    if (imageform && imageform.length > 0) {
      for (const image of imageform) {
        newMeda.push({
          description: image.description,
          path: image.name,
          type: image.type
        });
        const imageData: any = {
          uri: image.uri,
          name: image.name,
          type: image.type
        };
        // Convert the URI to a Blob
        formData.append("medias", imageData);
        fileBlob = await uriToBlob(imageData.uri);
        Platform.OS === "web"
          ? formData.append("medias", fileBlob, imageData.name)
          : formData.append("medias", imageData);
        // Append the Blob and filename
      }

      newMeda.length > 0 &&
        formData.append("metamedia", JSON.stringify(newMeda));
    } else {
      formData.append("metamedia", "");
      formData.append("medias", ""); // اگر عکسی نباشد
    }
    formData.append("_id", _id);
    formData.append("idOperation", idOperation);
    formData.append("startTime", startTime);
    finishCarwashMutation(formData);
  };
  useEffect(() => {
    if (error) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: error ? displayError(error).message : "خطای ثبت",
          icon: "triangle-exclamation",
          isOpen: true,
          title: displayError(error).title
        })
      );
    }
    if (isSuccess) {
      reset();
      router.back();
    }
  }, [error, isSuccess]);
  return (
    <View style={styles.container}>
      <ShowPelack pelack={pelack} />
      <Animated.View
        entering={FadeInUp.duration(500).easing(Easing.ease)}
        style={{ ...getRTLStyle() }}
      >
        <Label lable="*تصاویر بعد از شستشو" type="caption" />
        <Addmedia imageform={imageform} setImageform={setImageform} />
      </Animated.View>
      <Animated.View
        style={{ justifyContent: "center", alignItems: "center" }}
        entering={FadeInUp.duration(700).easing(Easing.ease)}
      >
        <Button
          title={"ثبت"}
          onPress={onSubmit}
          style={{ borderRadius: 13 }}
          loader={isLoading}
        />
      </Animated.View>
    </View>
  );
};

export default FinishCarWash;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
    overflow: "hidden"
  }
});
