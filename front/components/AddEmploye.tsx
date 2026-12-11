import Colors from "@/constants/Colors";
import { TextContain } from "@/constants/TextContain";
import { UserState } from "@/interface/user_type.t";
import { setNotification } from "@/redux/slices/notification.slice";
import {
  useCreateEmplyeMutation,
  useEditEmplyeMutation,
  useGetMenuEmplyeQuery
} from "@/services/repairmangApi";
import { displayError } from "@/util/errror_api";
import { isValidPhone } from "@/util/validation";
import { skipToken } from "@reduxjs/toolkit/query";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Easing, ScrollView, StyleSheet, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useDispatch } from "react-redux";
import Swiper from "./auth/Swiper";
import Button from "./Buttom";
import GroupBox from "./GroupBox";
import Input from "./Input";
import Label from "./Label";

type Props = {
  item?: {
    id: string;
    name: string;
    mobile: string;
    semat: string;
    status: string;
  };
};

const manegerManu = [
  {
    id: "menysys_11",
    label: "رویداد های تعمیرات",
    sys: "repair_event",
    selec: false
  },
  {
    id: "menysys_12",
    label: "مشتریان",
    sys: "customers",
    selec: false
  },
  {
    id: "menysys_13",
    label: "آرشیو تعمیرات",
    sys: "archive_repair",
    selec: false
  },
  {
    id: "menysys_1",
    label: "کارواش",
    sys: "carwash",
    selec: false
  },
  {
    id: "menysys_2",
    label: "تعویض روغن",
    sys: "oil",
    selec: false
  },
  {
    id: "menysys_3",
    label: "پذیرش حضوری",
    sys: "accepr",
    selec: false
  },
  {
    id: "menysys_4",
    label: "ثبت پرونده تعمیر",
    sys: "document_reg",
    selec: false
  },
  {
    id: "menysys_5",
    label: "ثبت راننده",
    sys: "driver",
    selec: false
  },
  {
    id: "menysys_6",
    label: "ثبت سازمان",
    sys: "unit",
    selec: false
  },
  {
    id: "menysys_7",
    label: "ثبت تکنسین",
    sys: "manage_tec",
    selec: false
  },
  {
    id: "menysys_8",
    label: "ثبت ماشین",
    sys: "car",
    selec: false
  },
  {
    id: "menysys_9",
    label: "فرم پذیرش",
    sys: "formaccept",
    selec: false
  },
  {
    id: "menysys_10",
    label: "فرم بازدید دوره ای",
    sys: "checkform",
    selec: false
  }
  // {
  //   id: "menysys_14",
  //   label: "مدیریت گزارش و ظایف ها",
  //   sys: "task_managment",
  //   selec: false
  // }
];
const AddEmploye = ({ item }: Props) => {
  const [menu, setMenu] = useState<string[]>([]);
  const {
    data,
    refetch,
    isSuccess: isMenuSuccess,
    error
  } = useGetMenuEmplyeQuery(
    item?.id && item.id.length === 24 ? { ide: item.id } : skipToken
  );

  const [createEmplye, { isLoading, isSuccess, isError, reset }] =
    useCreateEmplyeMutation({
      fixedCacheKey: "createEmplyeMutation"
    });
  const [
    editEmplye,
    {
      isLoading: editLoading,
      isSuccess: editSuccess,
      isError: editError,
      reset: editReset,
      error: editErrorData
    }
  ] = useEditEmplyeMutation({
    fixedCacheKey: "createEmplyeMutation"
  });
  const dispatch = useDispatch();

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm({
    defaultValues: {
      name: item?.name ? item?.name : "",
      mobile: item?.mobile ? item?.mobile : "",
      semat: item?.semat ? item?.semat : ""
    }
  });

  const onSubmit = (data: any) => {
    const isValidMobile = isValidPhone(data.mobile);
    if (!isValidMobile) {
      dispatch(
        setNotification({
          isOpen: true,
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: TextContain.error.isNotValidMobile,
          icon: "mobile",
          title: "شماره همراه"
        })
      );
      return;
    }
    let dataEdit: any = {
      id: item?.id,
      name: data.name,
      mobile: data.mobile,
      semat: data.semat,
      status: statususer,
      menu: []
    };
    if (menu.length > 0) {
      dataEdit.menu = menu;
    }
    if (item?.id) {
      dataEdit.status = statususer;
      editEmplye(dataEdit);
    } else {
      const { status, ...data } = dataEdit;

      createEmplye(data);
    }

    // Here you can dispatch an action or call an API to save the employee data
  };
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
          description: displayError(errors).message,
          icon: "triangle-exclamation",
          isOpen: true,
          title: "خطا"
        })
      );
    }
  }, [isError]);

  useEffect(() => {
    if (editSuccess) {
      editReset();
      router.dismiss();
    }
  }, [editSuccess]);
  useEffect(() => {
    if (editError) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: displayError(editErrorData).message,
          icon: "triangle-exclamation",
          isOpen: true,
          title: "خطا"
        })
      );
    }
  }, [editError]);
  const done = (id: string, status: boolean) => {
    if (status) {
      setMenu((prev) => [...prev, id]);
    } else {
      setMenu((prev) => prev.filter((item) => item !== id));
    }
  };
  const [statususer, setStatususer] = useState(item?.status);
  const statusHandelr = () => {
    if (item?.status === UserState.ACTIVE) {
      setStatususer(UserState.INACTIVE);
    } else {
      setStatususer(UserState.ACTIVE);
    }
  };
  useEffect(() => {
    if (item?.id && item.id.length === 24) {
      refetch();
    }
  }, []);

  useEffect(() => {
    if (isMenuSuccess && data && data.length > 0) {
      data.map((item) => setMenu((prev) => [...prev, item]));
    }
  }, [isMenuSuccess]);
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ gap: 10 }}>
          {item && item.status ? (
            <Swiper
              label={"وضعیت کاربر"}
              status={item.status === UserState.ACTIVE ? true : false}
              id={"std"}
              doSomething={statusHandelr}
            />
          ) : null}
          <Controller
            control={control}
            rules={{ required: true, maxLength: 100, minLength: 1 }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                value={value}
                valueState={onChange}
                autoCapitalize="none"
                keyboardType="default"
                maxLength={100}
                placeHolder={"نام و نام خانوادگی"}
                iconName={"account"}
                autoFocus={true}
                errorType={errors.name && "empty"}
                error_message={TextContain.error.empty}
              />
            )}
            name="name"
          />
          <Controller
            control={control}
            rules={{ required: true, maxLength: 11, minLength: 11 }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                value={value}
                valueState={onChange}
                autoCapitalize="none"
                keyboardType="decimal-pad"
                maxLength={11}
                placeHolder={"شماره همراه"}
                iconName={"cellphone-basic"}
                autoFocus={true}
                errorType={errors.mobile && "empty"}
                error_message={TextContain.error.empty}
              />
            )}
            name="mobile"
          />
          <Controller
            control={control} // این خیلی مهمه!
            rules={{ required: true, maxLength: 100, minLength: 1 }}
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                value={value}
                valueState={onChange}
                autoCapitalize="none"
                keyboardType="default"
                maxLength={100}
                placeHolder={"سمت شغلی"}
                iconName={"account-alert"}
                autoFocus={true}
                errorType={errors.semat && "empty"}
                error_message={TextContain.error.empty}
              />
            )}
            name="semat"
          />

          <Label
            lable={"سطح دستری کاربر به منوهای مدیریت"}
            type="caption"
            style={{ flex: 1, justifyContent: "flex-end" }}
          />

          <GroupBox lable="بخش مدیریتی">
            {manegerManu.map((item, index) => {
              const isSelect =
                data && data.length > 0
                  ? data.find((item2) => item2 === item.sys)
                    ? true
                    : false
                  : item.selec;
              return (
                <Swiper
                  key={item.id}
                  label={item.label}
                  status={isSelect}
                  id={item.sys}
                  doSomething={done}
                />
              );
            })}
          </GroupBox>
        </View>
      </ScrollView>
      <Animated.View
        style={{ justifyContent: "center", alignItems: "center" }}
        entering={FadeInUp.duration(700).easing(Easing.ease)}
      >
        <Button
          title={item?.id ? "ویرایش کارمند" : "ثبت کارمند"}
          onPress={handleSubmit(onSubmit)}
          style={{ borderRadius: 13 }}
          loader={isLoading || editLoading}
        />
      </Animated.View>
    </View>
  );
};

export default AddEmploye;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 10
  }
});
