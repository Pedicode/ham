// --- Chatreader.tsx ---
import Addmedia from "@/components/Addmedia";
import Avatar from "@/components/Avatar";
import ChatMessage from "@/components/MessageBubble";
import SendBar from "@/components/SendBar";
import Colors from "@/constants/Colors";
import { ChatIntefcae, ChatStatuse, ChatTypeFile } from "@/interface/chat.i";
import { setNotification } from "@/redux/slices/notification.slice";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { RootState } from "@/redux/store";
import {
  useChatFilesMutation,
  useChatTextMutation,
  useGetChatQuery
} from "@/services/chatApi";
import { displayError } from "@/util/errror_api";
import { getSocketInstance } from "@/util/socket";
import { uriToBlob } from "@/util/uri";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRoute } from "@react-navigation/native";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  ImageBackground,
  Keyboard,
  Platform,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
  ViewToken
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

const Chatreader = ({ details }: { details?: any }) => {
  const param: any = useRoute().params;
  const uid = param?.id || details?.id;
  const idreciverUser = param?.idreciverUser || details?.idreciverUser || "";
  const profile = useSelector((state: RootState) => state.profile);
  const logo = param?.image || details?.logo;
  const title = param?.name || details?.name;
  const [showImagePanel, setShowImagePanel] = useState(false);
  const [imageform, setImageform] = useState<any[]>([]);
  const flatListRef = useRef<FlatList>(null);

  const dispatch = useDispatch();
  const { height } = useWindowDimensions();

  const { data: dataChat, refetch: refetchChatQuery } = useGetChatQuery(
    { idcontact: idreciverUser },
    { refetchOnMountOrArgChange: true }
  );

  const [
    chatText,
    {
      isSuccess: isSuccessChatText,
      reset: resetChatTextMutation,
      data: dataChatText,
      isLoading: isLoadingChatText,
      isError: isErrorChatText,
      error: errorChatText
    }
  ] = useChatTextMutation({ fixedCacheKey: "chatTextMutation" });

  const [
    chatFiles,
    {
      isSuccess: isSuccessChatFiles,
      reset: resetChatFilesMutation,
      data: dataChatFiles,
      error: errorChatFiles,
      isError: isErrorChatFiles,
      isLoading: isLoadingChatFiles
    }
  ] = useChatFilesMutation({ fixedCacheKey: "chatFilesMutation" });

  const sendMessage = async (message: string, type: ChatTypeFile) => {
    if (imageform.length > 0) {
      const formData = new FormData();
      const newMedia: any[] = [];
      for (const image of imageform) {
        const fileBlob = await uriToBlob(image.uri);
        newMedia.push({
          description: image.description,
          path: image.name,
          type: image.type
        });

        const imageData: any = {
          uri: image.uri,
          name: image.name,
          type: image.type
        };

        Platform.OS === "web"
          ? formData.append("chatmedia", fileBlob, image.name)
          : formData.append("chatmedia", imageData);
      }

      formData.append("metamedia", JSON.stringify(newMedia));
      formData.append("reciver", uid);
      formData.append("sender", profile._id);
      formData.append("idreciverUser", idreciverUser);

      chatFiles(formData);
    }
    if (message.trim().length > 0) {
      const items: ChatIntefcae = {
        reciver: uid,
        idreciverUser,
        chatContact: {
          chatType: ChatTypeFile.TEXT,
          contact: message,
          reciver: uid,
          sender: profile._id
        },
        chatStatuse: {
          status: ChatStatuse.SENT,
          uidRequest: profile._id
        },
        sender: profile._id
      };
      chatText(items);
    }
    Keyboard.dismiss();
  };

  const [isRefreshing, setIsRefreshing] = useState(false);
  const handleRefresh = async () => {
    setIsRefreshing(true);
    refetchChatQuery();
    setIsRefreshing(false);
  };

  useEffect(() => {
    resetChatTextMutation();
    refetchChatQuery();
  }, [isSuccessChatText, dataChatText]);

  useEffect(() => {
    resetChatFilesMutation();
    refetchChatQuery();
    setImageform([]);
    setShowImagePanel(false);
  }, [isSuccessChatFiles, dataChatFiles]);

  useEffect(() => {
    if (isErrorChatFiles || isErrorChatText) {
      dispatch(
        setNotification({
          buttonTitle: "",
          color: Colors.dark.error_icon,
          description: displayError(errorChatText || errorChatFiles).message,
          icon: "triangle-exclamation",
          isOpen: true,
          title: "گفتگو"
        })
      );
    }
  }, [isErrorChatText, isErrorChatFiles]);

  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  useEffect(() => {
    if (refrehs.isRefresh && refrehs.message === "refetch_chat") {
      refetchChatQuery();
      dispatch(setRefresh({ isRefresh: false, message: "" }));
    }
  }, [refrehs]);

  useEffect(() => {
    if (Platform.OS === "web") {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: false });
      }, 100);
    }
  }, [dataChat?.chatContact?.length]);

  // Mark seen messages
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      viewableItems.forEach((item) => {
        const message = item.item;
        if (
          message.sender !== profile?.uid._id.toString().trim() &&
          message.status !== "seen"
        ) {
          getSocketInstance().then((socket) => {
            socket.emit("chat:seen", {
              messageId: message._id,
              chatId: uid,
              senderId: message.sender,
              receiverId: message.reciver
            });
          });
        }
      });
    }
  ).current;

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50
  };

  const camerahandler = () => {
    setShowImagePanel((prev) => !prev);
    setImageform([]);
  };

  return (
    <ImageBackground
      source={require("@/assets/images/chat_message.png")}
      style={styles.container}
      imageStyle={styles.imageBackground}
    >
      <View style={[styles.liastChat, { height: height - 5 }]}>
        <View style={{ borderRadius: 20, flexDirection: "row", margin: 5 }}>
          <TouchableOpacity
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center"
            }}
            onPress={() => router.back()}
          >
            <MaterialIcons
              name="keyboard-arrow-left"
              size={32}
              color={"#000"}
            />
          </TouchableOpacity>
          <Avatar
            item={{ imageprofile: logo, name: title }}
            index={0}
            type="row-reverse"
            styleLabels={{ alignItems: "center", justifyContent: "center" }}
            style={{ alignItems: "center", justifyContent: "center" }}
            cordinate={50}
            styleText={{ alignItems: "center" }}
            styleContainer={{
              left: -10,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "transparent"
            }}
          />
        </View>

        <FlatList
          ref={flatListRef}
          data={
            Platform.OS === "web"
              ? dataChat?.chatContact || []
              : [...(dataChat?.chatContact || [])].reverse()
          }
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => {
            const isMe =
              item.sender.toString().trim() ===
              profile?.uid._id.toString().trim();
            return (
              <ChatMessage
                text={item.chatType === "text" ? item.contact : undefined}
                image={
                  item.chatType === "image" ? { uri: item.contact } : undefined
                }
                time={new Date(item.createdAt || "").toLocaleTimeString(
                  "fa-IR",
                  {
                    hour: "2-digit",
                    minute: "2-digit"
                  }
                )}
                status={item.status === "sent" ? "sent" : "seen"}
                isMe={isMe}
              />
            );
          }}
          inverted={Platform.OS !== "web"}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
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

      {showImagePanel ? (
        <Addmedia
          imageform={imageform}
          setImageform={setImageform}
          showComment={false}
        />
      ) : null}
      <SendBar
        onSend={sendMessage}
        camerahandler={camerahandler}
        imageform={imageform}
        isLoading={isLoadingChatFiles || isLoadingChatText}
      />
    </ImageBackground>
  );
};

export default Chatreader;

const styles = StyleSheet.create({
  container: { width: "100%", height: "100%" },
  liastChat: { flex: 1 },
  imageBackground: {
    resizeMode: "repeat",
    borderRadius: Platform.OS === "web" ? 20 : 0,
    opacity: 0.2
  }
});
