import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { IEquepmentList, TypeEquepment } from "@/interface/request.interface";
import {
  useAddEquepmentItemMutation,
  useUpdateEquepmentItemMutation
} from "@/services/commonApi";
import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import Addmedia from "./Addmedia";
import Button from "./Buttom";
import Input from "./Input";
import Label from "./Label";
type Props = {
  idrequestItem: string;
  idr: string;
  item?: any;
  type: "admin" | "client" | "org";
};

import { getShadowStyle } from "@/ui/shadow";
import { uriToBlob } from "@/util/uri";

const AddEquempment = ({ idr, idrequestItem, item, type }: Props) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
    getFieldState
  } = useForm<IEquepmentList>({
    defaultValues: {
      name: item?.name || "",
      description: item?.description || "",
      type: item?.type || "",
      orginalfee: item?.orginalfee || "0",
      finalfee: item?.finalfee || "0"
    }
  });

  const [imageform, setImageform] = useState<any[]>([]);
  const [isFormClosed, setIsFormClosed] = useState(false);
  const [addEquepmentItem, { isLoading, error, isError, isSuccess, reset }] =
    useAddEquepmentItemMutation({
      fixedCacheKey: "addRepairmentItem"
    });

  const [
    updateEquepmentItem,
    {
      isLoading: isLoadingUpdate,
      error: errorUpdate,
      isError: isErrorUpdate,
      isSuccess: isSuccessUpdate,
      reset: resetUpdate
    }
  ] = useUpdateEquepmentItemMutation({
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
      const { isDirty: nameDirty } = getFieldState("name");
      const { isDirty: typeDirty } = getFieldState("type");
      const { isDirty: descriptionDirty } = getFieldState("description");
      const { isDirty: orginalfeeDirty } = getFieldState("orginalfee");
      const { isDirty: finalfeeDirty } = getFieldState("finalfee");
      formData.append("idr", idr.toString());
      formData.append("idrequestItem", idrequestItem.toString());
      formData.append("idReparment", item._id.toString());
      nameDirty && formData.append("name", data.name);
      descriptionDirty && formData.append("description", data.description);
      orginalfeeDirty &&
        formData.append(
          "orginalfee",
          data.orginalfee.replaceAll(",", "").toString()
        );
      finalfeeDirty &&
        formData.append(
          "finalfee",
          data.finalfee.replaceAll(",", "").toString()
        );
      typeDirty && formData.append("type", data.type);
      updateEquepmentItem(formData);
    } else {
      formData.append("idr", idr.toString());
      formData.append("idrequestItem", idrequestItem.toString());
      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append(
        "orginalfee",
        data.orginalfee.replaceAll(",", "").toString()
      );
      formData.append("finalfee", data.finalfee.replaceAll(",", "").toString());
      formData.append("type", data.type);
      addEquepmentItem(formData);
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
  useEffect(() => {
    control._formValues.type = "new";
  }, []);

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
              placeHolder={"*عنوان کالا"}
              iconName={"car-wrench"}
              autoFocus={false}
              textAlign="right"
              errorType={errors.name && "empty"}
              error_message={TextContain.error.empty}
              autoCapitalize="none"
              selectTextOnFocus={false}
            />
          )}
          name="name"
        />
        <Controller
          control={control}
          rules={{ required: false }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              placeHolder={"توضیحات کالا"}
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
                  width: "100%",
                  justifyContent: "center",
                  alignItems: "flex-end"
                }}
              >
                {errors.type ? (
                  <Label
                    lable="نوع کالا را وارد کنید"
                    type="caption"
                    stl={{ color: Colors.dark.error, fontSize: 10 }}
                  />
                ) : null}
                <Label lable="*نوع کالا" type="caption" />
                <View
                  style={{
                    width: "100%",
                    borderRadius: 8,
                    backgroundColor: Colors.dark.input_back,
                    ...getShadowStyle(),
                    borderLeftWidth: 1,
                    borderRightWidth: 1,
                    borderColor: Colors.dark.bordr_or,
                    borderStyle: "dashed",
                    flexDirection: "row-reverse",
                    paddingHorizontal: 10,
                    alignItems: "center"
                  }}
                >
                  <Picker
                    style={{
                      width: "100%",
                      backgroundColor: Colors.dark.background,
                      padding: 10,
                      fontFamily: "Shabnam"
                    }}
                    itemStyle={{
                      fontFamily: "Shabnam",
                      backgroundColor: Colors.dark.background
                    }}
                    placeholder="نوع کالا را انتخاب کنید"
                    selectedValue={value}
                    onValueChange={onChange}
                    mode="dropdown"
                  >
                    <Picker.Item label="نو" value={TypeEquepment.NEW} />
                    <Picker.Item
                      label="دست دوم"
                      value={TypeEquepment.SECOND_HAND}
                    />
                  </Picker>
                </View>
              </View>
            )}
            name="type"
          />
        </View>

        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              placeHolder={"قیمت کالا"}
              iconName={"currency-rial"}
              autoFocus={false}
              errorType={errors.orginalfee && "empty"}
              error_message={TextContain.error.empty}
              autoCapitalize="none"
              keyboardType="decimal-pad"
              curency={true}
              textAlign="left"
              selectTextOnFocus={false}
            />
          )}
          name="orginalfee"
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

export default AddEquempment;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 10,
    gap: 10
  }
});
