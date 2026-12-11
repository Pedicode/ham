// --- Chatreader.tsx ---
import Addmedia from "@/components/Addmedia";
import AnimatedSearchBar from "@/components/AnimatedSearchBar";
import Loader from "@/components/Loader";
import NoteBubble from "@/components/NoteBubble";
import SendBar from "@/components/SendBar";
import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { ChatTypeFile } from "@/interface/chat.i";
import { NoteIntefcae } from "@/interface/note.i";
import { setNotification } from "@/redux/slices/notification.slice";
import { RootState } from "@/redux/store";
import {
  useGetnoteQuery,
  useNoteFilesMutation,
  useNoteTextMutation
} from "@/services/noteApi";
import { convertToPersianDateTime2 } from "@/util/date";
import { displayError } from "@/util/errror_api";
import { getSocketInstance } from "@/util/socket";
import { uriToBlob } from "@/util/uri";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRoute } from "@react-navigation/native";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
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

const Note = ({ details }: { details?: any }) => {
  const profile = useSelector((state: RootState) => state.profile);
  const [searchTerm, setSearchTerm] = useState("");

  const param: any = useRoute().params;
  const uid = profile.uid._id;
  const machinId = param?.machinId ? param.machinId : "";
  const [showImagePanel, setShowImagePanel] = useState(false);
  const [imageform, setImageform] = useState<any[]>([]);
  const flatListRef = useRef<FlatList>(null);
  const dispatch = useDispatch();
  const { height } = useWindowDimensions();
  const {
    data: dataChat,
    refetch: refetchChatQuery,
    isLoading
  } = useGetnoteQuery(
    { machineId: machinId },
    { refetchOnMountOrArgChange: true }
  );
  const [
    noteText,
    {
      isSuccess: isSuccessChatText,
      reset: resetChatTextMutation,
      data: dataChatText,
      isLoading: isLoadingChatText,
      isError: isErrorChatText,
      error: errorChatText
    }
  ] = useNoteTextMutation({ fixedCacheKey: "noteTextMutation" });

  const [
    noteFiles,
    {
      isSuccess: isSuccessChatFiles,
      reset: resetChatFilesMutation,
      data: dataChatFiles,
      error: errorChatFiles,
      isError: isErrorChatFiles,
      isLoading: isLoadingChatFiles
    }
  ] = useNoteFilesMutation({ fixedCacheKey: "chatFilesMutation" });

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
          ? formData.append("notemedia", fileBlob, image.name)
          : formData.append("notemedia", imageData);
      }
      formData.append("metamedia", JSON.stringify(newMedia));
      formData.append("uid", uid);
      machinId && formData.append("machineID", machinId);

      noteFiles(formData);
    }
    if (message.trim().length > 0) {
      const items: NoteIntefcae = {
        uid: uid,
        noteContact: {
          noteType: ChatTypeFile.TEXT,
          contact: message,
          machineID: machinId || null
        }
      };
      noteText(items);
    }
    Keyboard.dismiss();
  };
  useEffect(() => {
    resetChatTextMutation();
    resetChatFilesMutation();
  }, []);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const handleRefresh = async () => {
    setIsRefreshing(true);
    refetchChatQuery();
    setIsRefreshing(false);
  };
  const filteredMessages = (dataChat?.noteContact || []).filter((item) =>
    item.contact?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    resetChatTextMutation();
    resetChatFilesMutation();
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
          title: "یاداشت"
        })
      );
    }
  }, [isErrorChatText, isErrorChatFiles]);

  useEffect(() => {
    if (Platform.OS === "web") {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: false });
      }, 100);
    }
  }, [dataChat?.noteContact?.length]);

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
  const { width } = useWindowDimensions();
  const camerahandler = () => {
    setShowImagePanel((prev) => !prev);
    setImageform([]);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <View style={[styles.container]}>
        <View style={[styles.liastChat]}>
          <View style={{ flexDirection: "row", margin: 5, width: "100%" }}>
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
            <AnimatedSearchBar
              onChangeText={(t) => setSearchTerm(() => t)}
              width={
                Platform.OS === "web" ? Size.mobile.width - 80 : width * 0.9
              }
            />
          </View>
          {isLoading ? (
            <Loader />
          ) : (
            <FlatList
              ref={flatListRef}
              data={
                Platform.OS === "web"
                  ? filteredMessages
                  : [...filteredMessages].reverse()
              }
              keyExtractor={(item, index) => `message_${index.toString()}`}
              renderItem={({ item }) => {
                return (
                  <NoteBubble
                    text={item.noteType === "text" ? item.contact : undefined}
                    image={
                      item.noteType === "image"
                        ? { uri: item.contact }
                        : undefined
                    }
                    time={convertToPersianDateTime2(item.createdAt)}
                    isMe={false}
                  />
                );
              }}
              inverted={Platform.OS !== "web"}
              contentContainerStyle={{ paddingBottom: 30 }}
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
          )}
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
      </View>
    </View>
  );
};

export default Note;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    paddingHorizontal: 10
  },
  liastChat: { flex: 1 },
  imageBackground: {
    resizeMode: "repeat"
  },
  icon: {
    width: 16,
    height: 16
  }
});
