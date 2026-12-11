import AddNewServicesOil from "@/components/AddNewServicesOil";
import HeaderBack from "@/components/HeaderBack";
import Input from "@/components/Input";
import ServiceShow from "@/components/ServiceShow";
import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { IResponsSearchUID } from "@/interface/search.interface";
import { IServices } from "@/interface/technecian";
import { setFormt } from "@/redux/slices/Form.slice";
import { setNotification } from "@/redux/slices/notification.slice";
import { Search } from "@/services/search.class";
import { useAddChangeOilMutation } from "@/services/technecianApi";
import { getRTLStyle } from "@/ui/rtl";
import { displayError } from "@/util/errror_api";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import Animated, { Easing, FadeInUp } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Button from "../../../components/Buttom";
import GetUsernameBySearch from "../../../components/GetUsernameBySearch";
import Label from "../../../components/Label";
import Pelack from "../../../components/Pelack";

type Props = {};

const AddChangeOil = (props: Props) => {
  const [pelack, setPelack] = useState<Array<string>>([]);
  const [allarm, setAllarm] = useState(true);

  const dispatch = useDispatch();
  const [services, setServices] = useState<IServices[]>([]);
  const [kilometer, setKilometer] = useState(0);
  const search = new Search();
  const [addGranted, setAddGranted] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [fleetmangaerUsername, setFleetmangaerUsername] =
    useState<IResponsSearchUID>({
      _id: "",
      workshop: ""
    });
  const [addChangeOil, { isError, isLoading, isSuccess, reset, error }] =
    useAddChangeOilMutation({ fixedCacheKey: "oilChange-add" });
  const onSubmit = () => {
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

    if (kilometer === 0) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا کیلومتر فعلی را وارد کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "کیلومتر فعلی"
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
    if (services.length === 0) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: "لطفا حداقل یک سرویس را وارد کنید",
          icon: "triangle-exclamation",
          isOpen: true,
          title: "سرویس"
        })
      );
      return null;
    }
    const data = {
      machineID: pelack.join(""),
      operations: services,
      repairManagerId: fleetmangaerUsername._id,
      kilometer
    };
    addChangeOil(data);
  };

  const addServices = (item?: any) => {
    dispatch(
      setFormt({
        content: (
          <AddNewServicesOil
            setServices={setServices}
            count={services.length}
            kilometer={kilometer}
            item={item}
            setAllarm={setAllarm}
            allarm={allarm}
          />
        ),
        descript: "",
        title: item ? "ویرایش" : "سرویس جدید"
      })
    );
    router.push("/form");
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
            description: displayError(error).message,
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
  const pressHander = (index: number) => {
    let data: any = services[index];
    data["index"] = index;
    addServices(data);
  };
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="ثبت جدید" type="subheader" />
          <Image
            source={require("@/assets/images/car-oil.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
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
          <View style={styles.kilometer}>
            <Label lable="*کیلومتر" type="caption" />
            <Input
              value={kilometer}
              valueState={setKilometer}
              placeHolder={"کیلومتر"}
              iconName={"gauge"}
              autoFocus={false}
              keyboardType="decimal-pad"
              autoCapitalize={"none"}
              errorType={"none"}
              maxLength={30}
              error_message={TextContain.error.empty}
            />
          </View>
          <Animated.View
            entering={FadeInUp.duration(500).easing(Easing.ease)}
            style={{ ...getRTLStyle() }}
          >
            <Button
              title={"اضافه کردن خدمات سرویس"}
              onPress={addServices}
              style={{
                borderRadius: 13,
                flexDirection: "row",
                gap: 10,
                backgroundColor: Colors.dark.background,
                borderColor: Colors.dark.bordr_or
              }}
              labelStyle={{ color: "#000" }}
              image={require("@/assets/images/text_note.png")}
              loader={isLoading}
            />
          </Animated.View>
          <View style={{ flex: 2 }}>
            {Array.isArray(services) &&
              services.map((item, index) => (
                <TouchableOpacity
                  key={`ser_${index}`}
                  onPress={() => pressHander(index)}
                >
                  <Text>{item._id}</Text>
                  <ServiceShow item={item} />
                </TouchableOpacity>
              ))}
          </View>
          <Animated.View
            style={{ justifyContent: "center", alignItems: "center" }}
            entering={FadeInUp.duration(700).easing(Easing.ease)}
          >
            <Button
              title={"ثبت سرویس"}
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

export default AddChangeOil;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10,
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    overflow: "hidden"
  },
  image: {
    width: 32,
    height: 32
  },
  row: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center"
  },
  kilometer: {
    gap: 10,
    ...getRTLStyle()
  }
});
