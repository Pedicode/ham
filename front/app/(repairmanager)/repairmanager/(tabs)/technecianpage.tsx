import TabItem from "@/components/TabItem";
import { Activiation } from "@/interface/repair_item.interface";
import {
  useGetAllTechnecianQuery,
  useStatusTechMutation
} from "@/services/repairmangApi";
import { getRTLStyle } from "@/ui/rtl";
import React, { useCallback, useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring
} from "react-native-reanimated";

import TechnecianReg from "@/app/(auth)/(registery)/registery/req_technicians";
import AccpetAction from "@/components/AccpetAction";
import AddCircle from "@/components/AddCircle";
import EmptyList from "@/components/EmptyList";
import HeaderUser from "@/components/Header";
import Loader from "@/components/Loader";
import TechItemList from "@/components/TechItemList";
import { setSelectBox } from "@/redux/slices/select_box.slice";
import { RootState } from "@/redux/store";
import { router, useFocusEffect } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
const ITEM_HEIGHT = 80;
type Props = {};
const filterData = [
  { id: Activiation.ACTIVE, name: "مشعول به کار" },
  { id: Activiation.UNKNOWN, name: "درخواست همکاری" },
  { id: Activiation.DISACTIVE, name: "عدم همکاری" }
];
const HANDLE_SIZE = 90;
const ITEM_TAB_SAIZE = 90;
const Technecianpage = (props: Props) => {
  const [currentTab, setCurrentTab] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { data, isLoading, isSuccess, error, refetch } =
    useGetAllTechnecianQuery(
      { status: filterData[currentTab].id },
      {
        pollingInterval: currentTab === 1 ? 10000 : 0
      }
    );

  const moveHandle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: withSpring(currentTab * -ITEM_TAB_SAIZE - currentTab * 10)
        }
      ]
    };
  });
  const handleRefresh = () => {
    setIsRefreshing(true);
    // fetchData().then(() => setRefreshing(false));
  };
  const handleLoadMore = () => {
    // if (!isLoadingMore && !isEndReached) {
    //   fetchMoreData();
    // }
  };
  const dispatch = useDispatch();
  const [statusTech] = useStatusTechMutation();
  const acceptHandler = (idt: string, status: string) => {
    const data = {
      idt,
      status: status
    };
    statusTech(data);
    router.back();
  };
  const pressHndler = (item: any) => {
    dispatch(
      setSelectBox({
        content: (
          <AccpetAction
            acceptHandler={acceptHandler}
            id={item._id}
            disAcceptHandler={acceptHandler}
          />
        ),
        descript: item.description,
        title: item.name
      })
    );
    router.push("/selectbox");
  };
  const [isNotFocus, setIsNotFocus] = React.useState(false);

  const profile = useSelector((state: RootState) => state.profile);
  const addHandler = () => {
    dispatch(
      setSelectBox({
        content: <TechnecianReg showHeder={false} uid={profile?.uid._id} />,
        descript: "",
        title: "افزودن تکنسین"
      })
    );
    router.push("/selectbox");
  };
  useFocusEffect(
    useCallback(() => {
      if (!isNotFocus) {
        refetch();
      }
      setIsNotFocus(true);
      return () => {
        setIsNotFocus(false); // Reset the state when unfocusing
      };
    }, [isNotFocus])
  );
  return (
    <>
      {profile ? (
        <HeaderUser
          setting={true}
          name={`${profile.workshop}`}
          username={`${profile.uid.username} - کاربر ${profile?.name}`}
          image={profile.imageprofile ? profile.imageprofile : profile.logo}
        />
      ) : null}
      <View style={styles.container}>
        <View style={styles.filter}>
          <Animated.View style={[styles.handle, moveHandle]} />
          {filterData.map((item, index) => {
            const isFocuse = index === currentTab;
            return (
              <TouchableOpacity
                key={`tab_${item.id}`}
                onPress={() => setCurrentTab(() => index)}
              >
                <TabItem
                  {...item}
                  index={index}
                  newrequest={currentTab === 1 ? data?.length : 0}
                  isFocus={isFocuse}
                />
              </TouchableOpacity>
            );
          })}
        </View>
        <View
          style={{
            width: "100%",
            flex: 1,
            top: 10,
            alignItems: "flex-end",
            justifyContent: "center"
          }}
        >
          {isLoading ? <Loader /> : null}
          <FlatList
            data={data}
            keyExtractor={(item) => item._id.toString()}
            showsVerticalScrollIndicator={false}
            style={{ width: "100%" }}
            onEndReachedThreshold={0.5}
            onEndReached={handleLoadMore} // Load more data when reaching the end
            initialNumToRender={10} // Render a limited number of items initially for performance
            maxToRenderPerBatch={5} // Number of items rendered per batch
            windowSize={5}
            getItemLayout={(data, index) => ({
              length: ITEM_HEIGHT,
              offset: ITEM_HEIGHT * index,
              index
            })} // If item height is fixed
            removeClippedSubviews={true} // Improve memory consumption
            contentContainerStyle={{ flexGrow: data?.length ? 0 : 1 }} // Handle empty list nicely
            refreshing={isRefreshing} // For pull-to-refres
            onRefresh={handleRefresh} // For pull-to-refresh
            ListEmptyComponent={() => (
              <EmptyList
                style={{}}
                title={`لیست ${filterData[currentTab].name} خالی می باشد`}
              />
            )}
            renderItem={({ item, index }) => {
              return (
                <TouchableOpacity onPress={() => pressHndler(item)}>
                  <TechItemList item={item} index={index} />
                </TouchableOpacity>
              );
            }}
          />
        </View>
        <AddCircle presssHandler={addHandler} />
      </View>
    </>
  );
};

export default Technecianpage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 70
  },
  search: {},
  filter: {
    width: "100%",
    flexDirection: "row",
    gap: 10,

    justifyContent: "flex-start",
    alignItems: "flex-end",
    ...getRTLStyle()
  },
  handle: {
    width: HANDLE_SIZE,
    height: 3,
    backgroundColor: "#0180FF",
    position: "absolute",
    bottom: -10
  }
});
