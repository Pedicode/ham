import { TextContain } from "@/constants/TextContain";
import { useUpdateCheckupReaderMutation } from "@/services/repairmangApi";
import { useAddCheckupMutation } from "@/services/technecianApi";
import { uriToBlob } from "@/util/uri";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Platform, ScrollView, StyleSheet, View } from "react-native";
import Addmedia from "./Addmedia";
import Button from "./Buttom";
import Input from "./Input";

type Props = {
  idrequestItem?: string;
  idr?: string;
  itemdata?: any;
  isAdmin: boolean;
};

const AddInitialCheckup = ({
  idrequestItem,
  idr,
  itemdata,
  isAdmin
}: Props) => {
  const [imageform, setImageform] = useState<any[]>([]);

  useEffect(() => {
    if (itemdata && itemdata.media) {
      setImageform(() => itemdata.media);
    }
  }, [itemdata]);
  const [addCheckup, { isLoading, isSuccess, isError, error, reset }] =
    useAddCheckupMutation({
      fixedCacheKey: "update-key"
    });
  const [
    updateCheckupReader,
    { reset: resetUpdate, isSuccess: isSucessUpdate, isLoading: isLodUpd }
  ] = useUpdateCheckupReaderMutation({
    fixedCacheKey: "update-key"
  });
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      title: itemdata ? itemdata.title : "",
      description: itemdata ? itemdata.description : "",
      feeRepairman: itemdata ? itemdata.feeRepairman : "0",
      finalfee: itemdata?.finalfee
        ? itemdata?.finalfee
        : itemdata?.feeRepairman
        ? itemdata?.feeRepairman
        : "0"
    }
  });
  const onSubmit = async (data: any) => {
    const formData = new FormData();

    if (imageform && imageform.length > 0) {
      for (const image of imageform) {
        const fileBlob = await uriToBlob(image.uri);
        Platform.OS === "web"
          ? formData.append("medias", fileBlob, image.name)
          : formData.append("medias", image);
      }
    } else {
      formData.append("medias", ""); // اگر عکسی نباشد
    }

    idr && formData.append("idr", idr.toString());
    idrequestItem && formData.append("idrequestItem", idrequestItem.toString());
    itemdata &&
      itemdata._id &&
      formData.append("idConsider", itemdata._id.toString());
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append(
      "feeRepairman",
      data.feeRepairman.replaceAll(",", "").toString()
    );
    isAdmin &&
      formData.append("finalfee", data.finalfee.replaceAll(",", "").toString());
    !itemdata ? addCheckup(formData) : updateCheckupReader(formData);
  };
  useEffect(() => {
    if (isSuccess) {
      reset();
      router.dismiss();
    }
  }, [isSuccess]);

  // useEffect(() => {
  //   if (isSucessUpdate) {
  //     resetUpdate();
  //     router.dismiss();
  //   }
  // }, [isSucessUpdate]);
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
              placeHolder={"عنوان چکاپ"}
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
              placeHolder={"توضیحات چکاپ"}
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
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              value={value}
              valueState={onChange}
              placeHolder={"قیمت تقریبی کارشناس"}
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
        {isAdmin && (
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
        <View
          style={{ justifyContent: "center", alignItems: "center", margin: 5 }}
        >
          <Button
            title={itemdata ? "به روز رسانی" : "ثبت"}
            onPress={handleSubmit(onSubmit)}
            style={{ borderRadius: 13 }}
            loader={isLoading ? isLoading : isLodUpd}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default AddInitialCheckup;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 10,
    gap: 10
  }
});
