import Colors from "@/constants/Colors";
import { IContactAsk } from "@/interface/task.i";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { RootState } from "@/redux/store";
import {
  useAddTaskContentMutation,
  useGetTaskContentTaskQuery,
  useModifyTaskMutation
} from "@/services/repairmangApi";
import { getShadowStyle } from "@/ui/shadow";
import { convertToPersianDateTime } from "@/util/date";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Image,
  Keyboard,
  Platform,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import HeaderBack from "./HeaderBack";
import Label from "./Label";
import ChatMessage from "./MessageBubble";
import SearchPanel from "./Search";
import SendBar from "./SendBar";

type Props = {
  idt: string;
  task: string;
  uid: string;
  status?: string | undefined;
};

const TaskReder = ({ idt, task, uid, status }: Props) => {
  const flatListRef = useRef<FlatList>(null);
  const profile = useSelector((state: RootState) => state.profile);

  const {
    data,
    isLoading: taskLoading,
    error: errorList,
    refetch
  } = useGetTaskContentTaskQuery({
    tid: idt
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [searchData, setSearchData] = useState<IContactAsk["taskContent"]>([]);
  const [addTaskContent, { isLoading, isError, isSuccess, reset }] =
    useAddTaskContentMutation({
      fixedCacheKey: "add_task"
    });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const handleRefresh = async () => {
    setIsRefreshing(true);
    refetch();
    setIsRefreshing(false);
  };
  const sendMessage = async (message: string) => {
    if (message) {
      const dataItem = {
        reciver: uid,
        contact: message,
        idt: idt
      };

      Keyboard.dismiss();

      addTaskContent(dataItem)
        .unwrap()
        .then(() => {
          sendMessage("");
          reset();
        });
    }
  };
  const [modifyTask, { isSuccess: isSucessModify, error }] =
    useModifyTaskMutation({
      fixedCacheKey: "modify_task"
    });
  const statusFilter = [
    {
      title: "این وظیفه انجام شد",
      onPress: () => {
        const sendIatem = {
          idt: idt,
          status: "closed"
        };
        modifyTask(sendIatem);
        router.back();
      },
      icon: "clipboard-check",
      color: Colors.dark.success
    },
    {
      title: "وظیفه مذکور نیاز به پیگیری دارد",
      onPress: () => {
        const sendIatem = {
          idt: idt,
          status: "considering"
        };
        modifyTask(sendIatem);
        router.back();
      },
      icon: "clipboard-question",
      color: Colors.dark.font_org
    }
  ];
  const onSearch = (text: string) => {
    if (text && data) {
      const filtered = data.taskContent.filter((group) =>
        group.contact.includes(text)
      );

      setSearchData(filtered);
    } else {
      setSearchData([]);
    }
  };
  const dispatch = useDispatch();
  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  useEffect(() => {
    if (refrehs.isRefresh && refrehs.message === "refetch_task") {
      refetch();
      dispatch(setRefresh({ isRefresh: false, message: "" }));
    }
  }, [refrehs]);
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View
          style={{
            flexDirection: "row",

            gap: 10,
            justifyContent: "flex-end"
          }}
        >
          {statusFilter.map((item, index) => {
            return (
              <TouchableOpacity
                style={{
                  flexDirection: "row-reverse",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "#fff",
                  paddingHorizontal: 5,
                  paddingVertical: 3,
                  borderRadius: 20,
                  ...getShadowStyle()
                }}
                key={`Mnu_${index}`}
                onPress={item.onPress}
              >
                <FontAwesome6 name={item.icon} size={22} color={item.color} />
                <Label
                  lable={item.title}
                  type="caption"
                  stl={{ fontSize: 12 }}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </HeaderBack>
      <View style={styles.wrap}>
        <View
          style={{
            flexDirection: "row-reverse",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden"
          }}
        >
          <Image
            source={require("@/assets/images/task.png")}
            style={{ width: 32, height: 32 }}
          />
          <Label
            lable={task}
            type="caption"
            numberOfLines={1}
            style={{ flex: 1, justifyContent: "flex-end" }}
            stl={{ fontSize: 13 }}
          />
        </View>
        <SearchPanel
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={onSearch}
        />
        <FlatList
          ref={flatListRef}
          data={
            Platform.OS === "web"
              ? (searchData.length > 0 ? searchData : data?.taskContent) || []
              : [
                  ...(searchData.length > 0
                    ? searchData
                    : (data && data.taskContent) || [])
                ].reverse()
          }
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => {
            const isMe =
              item.sender.toString().trim() ===
              profile?.uid._id.toString().trim();
            return (
              <ChatMessage
                text={item.contact}
                time={convertToPersianDateTime(item.createdAt)}
                status={item.status === "sent" ? "sent" : "seen"}
                isMe={isMe}
              />
            );
          }}
          inverted={Platform.OS !== "web"}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            Platform.OS !== "web" ? (
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={handleRefresh}
                tintColor="#2f95dc"
              />
            ) : undefined
          }
        />
      </View>
      {status !== "closed" ? (
        <SendBar
          onSend={sendMessage}
          camerahandler={() => {}}
          isLoading={isLoading}
        />
      ) : null}
    </View>
  );
};

export default TaskReder;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  wrap: { flex: 1 }
});
