import AcceptMachineUser from "@/components/AcceptMachineUser";
import Addmedia from "@/components/Addmedia";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import Loader from "@/components/Loader";
import Colors from "@/constants/Colors";
import { IAcceptForm, ResultOfAccept } from "@/interface/repair_item.interface";
import { IChekListForm } from "@/interface/request.interface";
import { setNotification } from "@/redux/slices/notification.slice";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import {
  useAcceptRequestActionMutation,
  useGetAcceptRequestQuery,
  useGetAllAcceptFormQuery,
  useGetAllMachineTypeQuery
} from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import { displayError } from "@/util/errror_api";
import Icon from "@expo/vector-icons/FontAwesome6";
import { useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch } from "react-redux";

type Props = {};

const acceptmachin = (props: Props) => {
  const [addMachine, SetAddMachine] = useState<string>("");
  const param: any = useRoute().params;
  const [isLoadingData, setIsloadingData] = useState(false);
  const [acceptRequestAction, { isSuccess, isError, reset, error: addError }] =
    useAcceptRequestActionMutation({
      fixedCacheKey: "accept_Req"
    });
  const { data: AcceptRequest, error } = useGetAcceptRequestQuery({
    idr: param.idr
  });
  const [AcceptRequestData, setAcceptRequestData] = useState<ResultOfAccept[]>(
    []
  );
  const { data: GetAllMAchineType } = useGetAllMachineTypeQuery();
  const { data: GetAcceptItem, isLoading } = useGetAllAcceptFormQuery();
  const [list, setList] = useState<IChekListForm[] | undefined>([]);
  const [imageform, setImageform] = useState<any[]>([]);
  const save = () => {
    let newMeda: any[] = [];
    let formData = new FormData();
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
        // Append the Blob and filename
      }

      newMeda.length > 0 &&
        formData.append("metamedia", JSON.stringify(newMeda));
    } else {
      formData.append("metamedia", "");
      formData.append("medias", ""); // اگر عکسی نباشد
    }
    formData.append("idr", param.idr);
    formData.append("ida", AcceptRequest ? AcceptRequest._id : "");
    formData.append("metaresult", JSON.stringify(dataItems.result));
    acceptRequestAction(formData);
  };
  const pressMachineHandler = (name: string) => {
    SetAddMachine(() => name);
  };
  const dispatch = useDispatch();
  const media = () => {
    dispatch(
      setSelectBox({
        content: (
          <View style={{ top: -20 }}>
            <Addmedia imageform={imageform} setImageform={setImageform} />
          </View>
        ),
        descript: "",
        title: "بارگذاری تصاویر"
      })
    );
    router.push("/selectbox");
  };
  const [dataItems, setDataItems] = useState<IAcceptForm>({
    idr: "",
    result: []
  });
  useEffect(() => {
    if (addMachine) {
      setIsloadingData(() => true);
      const newData = GetAcceptItem?.filter((item) =>
        item.sugroup.some((d) => d.typeMachine.includes(addMachine))
      );
      setList(() => newData);
    }
  }, [addMachine]);
  useEffect(() => {
    list && setIsloadingData(() => false);
  }, [list]);
  useEffect(() => {
    if (AcceptRequest) {
      if (AcceptRequest.statusFirs === "active") {
        const out = AcceptRequest.result.filter((item) => item.type === "in");
        setAcceptRequestData(() => out);
      } else {
        const input = AcceptRequest.result.filter(
          (item) => item.type === "out"
        );
        setAcceptRequestData(() => input);
      }
    }
  }, [AcceptRequest]);

  useEffect(() => {
    if (isSuccess) {
      reset();
      router.dismiss();
    }
  }, [isSuccess]);
  useEffect(() => {
    if (isError) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: displayError(addError).message,
          icon: "triangle-exclamation",
          isOpen: true,
          title: "خطا"
        })
      );
    }
  }, [isError]);
  return (
    <LinearGradient
      colors={[Colors.dark.background, Colors.dark.back_form_back]}
      end={{ x: 0, y: 0 }}
      start={{ x: 1, y: 0 }}
      style={styles.container}
    >
      <HeaderBack>
        <View style={{ flexDirection: "row-reverse", gap: 15 }}>
          <TouchableOpacity style={styles.btn} onPress={save}>
            <Icon name={"bookmark"} size={32} color={Colors.dark.icon_input} />
            <Label
              lable="ثبت"
              type="caption"
              stl={{ color: Colors.dark.sub_title, fontSize: 16, top: -5 }}
            />
          </TouchableOpacity>
          <TouchableOpacity style={{ width: 32 }} onPress={media}>
            <Icon name={"camera"} size={26} color={Colors.dark.sub_title} />
          </TouchableOpacity>
        </View>
      </HeaderBack>

      <View style={{ ...getRTLStyle() }}>
        <View style={{ paddingHorizontal: 20 }}>
          <Label
            lable={
              "لطفا یکی از مدل های زیر را انتخاب کنید تا لیست مربوط به آن باز شود"
            }
            type="subheader"
            stl={{
              color: Colors.dark.title,
              top: -5
            }}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {GetAllMAchineType?.map((item, index) => {
              const isSelect = addMachine === item.name;
              return (
                <TouchableOpacity
                  key={item._id?.toString()}
                  style={{ alignItems: "center", marginHorizontal: 5 }}
                  onPress={() => pressMachineHandler(item.name)}
                >
                  <Icon
                    name="truck-monster"
                    size={32}
                    color={Colors.dark.header}
                  />
                  {isSelect && (
                    <View style={{ position: "absolute" }}>
                      <Icon name="check" size={32} color={Colors.dark.active} />
                    </View>
                  )}
                  <Label
                    lable={item.name}
                    type="subheader"
                    stl={{
                      color: Colors.dark.header,
                      fontSize: 14,
                      top: -5
                    }}
                  />
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </View>
      {isLoadingData && <Loader />}

      {list && list.length > 0 && AcceptRequestData ? (
        <FlatList
          data={list}
          keyExtractor={(item) => item._id!.toString()}
          renderItem={({ item, index }) => {
            return (
              <AcceptMachineUser
                items={item}
                setDataItems={setDataItems}
                acceptRequest={AcceptRequestData}
              />
            );
          }}
        />
      ) : null}
    </LinearGradient>
  );
};

export default acceptmachin;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  btn: {
    justifyContent: "center",
    alignItems: "center"
  }
});
