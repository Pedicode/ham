import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { IRepairment } from "@/interface/request.interface";
import {
  useAddReapairmentItemMutation,
  useUpdateReapairmentItemMutation
} from "@/services/commonApi";
import { uriToBlob } from "@/util/uri";
import { router } from "expo-router";
import moment from "jalali-moment";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import Addmedia from "./Addmedia";
import Button from "./Buttom";
import PersianDatePicker from "./DataPicker";
import Input from "./Input";
import Label from "./Label";
type Props = {
  idrequestItem: string;
  idr: string;
  item?: any;
  type: "admin" | "client" | "org";
};

const AddRepairment = ({ idr, idrequestItem, item, type }: Props) => {
  const today = moment().jDate();
  const todayMonth = moment().jMonth() + 1; // ماه جاری
  const todayYear = moment().jYear(); // سال جاری
  const todayFormatted = `${todayYear}/${todayMonth}/${today}`;
  const {
    control,

    handleSubmit,
    formState: { errors, isDirty },
    watch,
    getFieldState
  } = useForm<IRepairment>({
    defaultValues: {
      title: item?.title || "",
      description: item?.description || "",
      finalfee: item?.finalfee || "0",
      feeRepairman: item?.feeRepairman || "0",
      startAt: item?.startAt || todayFormatted,
      endAt: item?.endAt || "هنگام اتمام تعمیر"
    }
  });

  const [imageform, setImageform] = useState<any[]>([]);
  const [isFormClosed, setIsFormClosed] = useState(false);
  const [addReapairmentItem, { isLoading, error, isError, isSuccess, reset }] =
    useAddReapairmentItemMutation({
      fixedCacheKey: "addRepairmentItem"
    });
  const [
    updateReapairmentItem,
    {
      isLoading: isLoadingUpdate,
      error: errorUpdate,
      isError: isErrorUpdate,
      isSuccess: isSuccessUpdate,
      reset: resetUpdate
    }
  ] = useUpdateReapairmentItemMutation({
    fixedCacheKey: "addRepairmentItem"
  });

  const onSubmit = async (data: any) => {
    let newMeda: any[] = [];
    const formData = new FormData();
    let fileBlob: any;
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
    if (item) {
      const { isDirty: startAtDirty } = getFieldState("startAt");
      const { isDirty: endAtDirty } = getFieldState("endAt");
      const { isDirty: titleDirty } = getFieldState("title");
      const { isDirty: descriptionDirty } = getFieldState("description");
      const { isDirty: feeRepairmanDirty } = getFieldState("feeRepairman");
      const { isDirty: finalfeeDirty } = getFieldState("finalfee");
      formData.append("idr", idr.toString());
      formData.append("idrequestItem", idrequestItem.toString());
      formData.append("idReparment", item._id.toString());
      titleDirty && formData.append("title", data.title);
      descriptionDirty && formData.append("description", data.description);
      feeRepairmanDirty &&
        formData.append(
          "feeRepairman",
          data.feeRepairman.replaceAll(",", "").toString()
        );
      finalfeeDirty &&
        formData.append(
          "finalfee",
          data.finalfee.replaceAll(",", "").toString()
        );
      startAtDirty && formData.append("startAt", data.startAt);
      endAtDirty && formData.append("endAt", data.endAt);
      updateReapairmentItem(formData);
    } else {
      formData.append("idr", idr.toString());
      formData.append("idrequestItem", idrequestItem.toString());
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append(
        "feeRepairman",
        data.feeRepairman.replaceAll(",", "").toString()
      );
      formData.append("finalfee", data.finalfee.replaceAll(",", "").toString());
      formData.append("startAt", data.startAt);
      formData.append("endAt", data.endAt);
      addReapairmentItem(formData);
    }
  };
  useEffect(() => {
    if (isSuccess || isSuccessUpdate) {
      setIsFormClosed(true); // فرم را بسته کن
      reset();
      resetUpdate();
    }
  }, [isSuccess, isSuccessUpdate]);
  useEffect(() => {
    if (isFormClosed) {
      reset();
      router.dismissAll();
    }
  }, [isFormClosed]);
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              placeHolder={"*عنوان تعمیر"}
              iconName={"car-wrench"}
              autoFocus={false}
              textAlign="right"
              errorType={errors.title && "empty"}
              error_message={TextContain.error.empty}
              autoCapitalize="none"
              selectTextOnFocus={false}
            />
          )}
          name="title"
        />
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              placeHolder={"توضیحات تعمیر"}
              iconName={"comment-processing-outline"}
              autoFocus={false}
              selectTextOnFocus={false}
              multiline={true}
              numberOfLines={4}
              errorType={errors.description && "empty"}
              error_message={TextContain.error.empty}
              autoCapitalize="none"
              textAlign="right"
            />
          )}
          name="description"
        />
        <View
          style={{
            flexDirection: "row-reverse",
            justifyContent: "space-between"
          }}
        >
          <Controller
            control={control}
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <View
                style={{
                  justifyContent: "center",
                  alignItems: "flex-end",
                  width: "50%"
                }}
              >
                {errors.startAt && (
                  <Label
                    lable="تاریخ شروع را وارد کنید"
                    type="caption"
                    stl={{ color: Colors.dark.error, fontSize: 10 }}
                  />
                )}
                <Label lable="*تاریخ شروع" type="caption" />
                <PersianDatePicker
                  selectedDate={value}
                  setSelectedDate={onChange}
                />
              </View>
            )}
            name="startAt"
          />
          <Controller
            control={control}
            rules={{ required: item ? true : false }}
            render={({ field: { onChange, onBlur, value } }) => (
              <View
                style={{
                  justifyContent: "center",
                  alignItems: "flex-end",
                  width: "50%"
                }}
              >
                {errors.endAt && (
                  <Label
                    lable="تاریخ پایان را وارد کنید"
                    type="caption"
                    stl={{ color: Colors.dark.error, fontSize: 10 }}
                  />
                )}
                <Label lable="تاریخ پایان" type="caption" />
                <PersianDatePicker
                  selectedDate={value}
                  setSelectedDate={onChange}
                />
              </View>
            )}
            name="endAt"
          />
        </View>

        <Controller
          control={control}
          rules={{ required: false }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              placeHolder={"قیمت تکنسین"}
              iconName={"currency-rial"}
              autoFocus={false}
              errorType={errors.feeRepairman && "empty"}
              error_message={TextContain.error.empty}
              autoCapitalize="none"
              keyboardType="decimal-pad"
              curency={true}
              textAlign="left"
              selectTextOnFocus={false}
            />
          )}
          name="feeRepairman"
        />
        {type === "admin" && (
          <Controller
            control={control}
            rules={{ required: true }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                value={value}
                valueState={onChange}
                placeHolder={"قیمت نهایی"}
                iconName={"currency-rial"}
                autoFocus={false}
                errorType={errors.finalfee && "empty"}
                error_message={TextContain.error.empty}
                autoCapitalize="none"
                keyboardType="decimal-pad"
                curency={true}
                textAlign="left"
                selectTextOnFocus={false}
              />
            )}
            name="finalfee"
          />
        )}
        <Addmedia imageform={imageform} setImageform={setImageform} />
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <Button
            title={item ? "به روز رسانی" : "ثبت"}
            onPress={handleSubmit(onSubmit)}
            style={{ borderRadius: 13 }}
            loader={isLoading || isLoadingUpdate}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default AddRepairment;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 10,
    gap: 10
  }
});
