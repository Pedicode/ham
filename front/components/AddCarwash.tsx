import Colors from "@/constants/Colors";
import { IResponsSearchUID } from "@/interface/search.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import { Search } from "@/services/search.class";
import { useAddCarwashMutation } from "@/services/technecianApi";
import { getRTLStyle } from "@/ui/rtl";
import { displayError } from "@/util/errror_api";
import { uriToBlob } from "@/util/uri";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Platform, StyleSheet, View } from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Addmedia from "./Addmedia";
import Button from "./Buttom";
import GetUsernameBySearch from "./GetUsernameBySearch";
import Label from "./Label";
import Pelack from "./Pelack";

type Props = {};

const AddCarwash = (props: Props) => {
  const [pelack, setPelack] = useState<Array<string>>([]);
  const dispatch = useDispatch();
  const [imageform, setImageform] = useState<any[]>([]);
  const search = new Search();
  const [addGranted, setAddGranted] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [fleetmangaerUsername, setFleetmangaerUsername] =
    useState<IResponsSearchUID>({
      _id: "",
      workshop: ""
    });
  const [addCarwash, { isError, isLoading, isSuccess, reset, error }] =
    useAddCarwashMutation({ fixedCacheKey: "carwash-add" });
  const onSubmit = async () => {
    const allNotEmpty = pelack.every((item) => item.trim() !== "");
    if (!allNotEmpty) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا پلاک را وارد کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "پلاک"
        })
      );
      return null;
    }
    if (!fleetmangaerUsername._id) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا تعمیرگاه را وارد کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "انتخاب تعمیرگاه"
        })
      );
      return null;
    }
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
    formData.append("media[]", JSON.stringify([]));
    formData.append("pelack", pelack.join(""));
    formData.append("repairManagerId", fleetmangaerUsername._id.toString());

    addCarwash(formData);
  };
  useEffect(() => {
    pelack.join("").length === 8
      ? setShowLoading(() => true)
      : setShowLoading(() => false);
  }, [pelack]);
  const checkPermisstion = () => {
    search
      .pelachCheck(pelack.join(""))
      .then((res) => {
        if (res.permission == "empty") {
          dispatch(
            setNotification({
              isOpen: true,
              buttonTitle: "",
              color: Colors.dark.error_icon,
              description: "همچین پلاکی ثبت نشده است",
              icon: "file-image",
              title: "پلاک"
            })
          );
          setShowLoading(() => false);
          setPelack(() => []);
          setAddGranted(() => false);
        } else if (res.permission === "granted") {
          setShowLoading(() => false);
          setAddGranted(() => true);
        }
      })
      .catch((err) => {
        dispatch(
          setNotification({
            isOpen: true,
            buttonTitle: "",
            color: Colors.dark.error_icon,
            description: displayError(err).message,
            icon: "file-image",
            title: "پلاک"
          })
        );
        setShowLoading(() => false);
        setAddGranted(() => false);
      });
  };
  useEffect(() => {
    showLoading && checkPermisstion();
  }, [showLoading]);
  useEffect(() => {
    if (error) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: displayError(error).message,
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
      <Pelack setPelack={setPelack} />
      {addGranted ? (
        <>
          <GetUsernameBySearch
            workshop={fleetmangaerUsername.workshop || ""}
            search_title="جستجوی تعمیرگاه"
            setUsernameRepair={setFleetmangaerUsername}
            search_desc="نام تعمیرگاه را وارد کنید"
            type="repairmanagent"
          />
          <Animated.View
            entering={FadeInUp.duration(500).easing(Easing.ease)}
            style={{ ...getRTLStyle() }}
          >
            <Label lable="*تصاویر قبل از شستشو" type="caption" />
            <Addmedia imageform={imageform} setImageform={setImageform} />
          </Animated.View>
          <Animated.View
            style={{ justifyContent: "center", alignItems: "center" }}
            entering={FadeInUp.duration(700).easing(Easing.ease)}
          >
            <Button
              title={"ثبت ماشین"}
              onPress={onSubmit}
              style={{ borderRadius: 13 }}
              loader={isLoading}
            />
          </Animated.View>
        </>
      ) : null}
      {showLoading ? <ActivityIndicator color={"#000"} size={"large"} /> : null}
    </View>
  );
};

export default AddCarwash;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 10,
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: "space-between",
    overflow: "hidden"
  }
});
