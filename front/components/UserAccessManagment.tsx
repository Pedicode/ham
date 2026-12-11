import { UserState } from "@/interface/user_type.t";
import { setFormt } from "@/redux/slices/Form.slice";
import {
  useChangeAccessUserMutation,
  useGetAllAccessUserQuery
} from "@/services/profileApi";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  useWindowDimensions,
  View
} from "react-native";
import { useDispatch } from "react-redux";
import AddCircle from "./AddCircle";
import CreateAccessUser from "./CreateAccessUser";
import Swiper from "./auth/Swiper";

type Props = {};

const UserAccessManagment = (props: Props) => {
  const dispatch = useDispatch();
  const { data, isLoading, isSuccess, refetch } = useGetAllAccessUserQuery(
    undefined,
    {
      refetchOnFocus: true,
      refetchOnReconnect: true
    }
  );
  const [changeAccessUser, { isError, isSuccess: isSuccessChange, reset }] =
    useChangeAccessUserMutation({ fixedCacheKey: "status-change" });
  const editUser = () => {
    dispatch(
      setFormt({
        content: <CreateAccessUser refetch={refetch} />,
        title: "ویرایش پروفایل",
        descript: "لطفا اطلاعات خود را ویرایش کنید"
      })
    ),
      router.push("/form");
  };
  const { height } = useWindowDimensions();
  return (
    <View style={[styles.container]}>
      <FlatList
        data={data?.accessUsers || []}
        keyExtractor={(item) => item._id.toString()}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
        style={{ height: height - 100, width: "100%" }}
        renderItem={({ item, index }) => (
          <Swiper
            key={item._id}
            doSomething={(id, status) => {
              changeAccessUser({ id: item._id, status: status });
              reset();
            }}
            label={item.name}
            status={item.state === UserState.ACTIVE ? true : false}
          />
        )}
      />
      <AddCircle
        presssHandler={editUser}
        style={{
          bottom: Platform.OS === "web" ? 150 : 60,
          left: 10
        }}
      />
    </View>
  );
};

export default UserAccessManagment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 20,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
    gap: 30
  }
});
