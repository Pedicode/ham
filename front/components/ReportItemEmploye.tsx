import { GroupedContactByDate } from "@/interface/employe.i";
import { setRefresh } from "@/redux/slices/refresh.slice";
import { RootState } from "@/redux/store";
import {
  useAddReportEmployeMutation,
  useGetReportEmployeQuery
} from "@/services/employeApi";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Keyboard,
  Platform,
  RefreshControl,
  StyleSheet,
  View
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import Loader from "./Loader";
import ReportViewItem from "./ReportViewItem";
import SearchPanel from "./Search";
import SendBar from "./SendBar";

type Props = {};

const ReportItemEmploye = (props: Props) => {
  const [addReportEmploye, { isError, isLoading, isSuccess, reset }] =
    useAddReportEmployeMutation({
      fixedCacheKey: "add_emplyue_rep"
    });
  const flatListRef = useRef<FlatList>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchData, setSearchData] = useState<GroupedContactByDate[]>([]);
  const { data, isLoading: fetshLoading, refetch } = useGetReportEmployeQuery();
  const sendMessage = async (message: string) => {
    if (message) {
      const dataItem = {
        contact: message
      };
      Keyboard.dismiss();
      addReportEmploye(dataItem)
        .unwrap()
        .then(() => {
          sendMessage("");
          reset();
        });
    }
  };
  const [isRefreshing, setIsRefreshing] = useState(false);
  const handleRefresh = async () => {
    setIsRefreshing(true);
    refetch();
    setIsRefreshing(false);
  };
  const onSearch = (text: string) => {
    if (text && data) {
      const filtered = data
        .map((group) => {
          const matchedContents = group.contents.filter((content) =>
            content.contact.toLowerCase().includes(text.toLowerCase())
          );
          if (matchedContents.length > 0) {
            return {
              date: group.date,
              contents: matchedContents
            };
          }
          return null;
        })
        .filter(Boolean) as GroupedContactByDate[];

      setSearchData(filtered);
    } else {
      setSearchData([]);
    }
  };
  const dispatch = useDispatch();
  const refrehs = useSelector((state: RootState) => state.refreshToUpade);
  useEffect(() => {
    if (refrehs.isRefresh && refrehs.message === "refetch_report") {
      refetch();
      dispatch(setRefresh({ isRefresh: false, message: "" }));
    }
  }, [refrehs]);
  return (
    <View style={styles.container}>
      <View style={styles.wrap}>
        {fetshLoading ? <Loader /> : null}
        <SearchPanel
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSearch={onSearch}
        />
        <FlatList
          ref={flatListRef}
          data={
            Platform.OS === "web" ? data || [] : [...(data || [])].reverse()
          }
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => {
            return <ReportViewItem items={item} />;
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
      <SendBar
        onSend={sendMessage}
        camerahandler={() => {}}
        isLoading={isLoading}
      />
    </View>
  );
};

export default ReportItemEmploye;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  wrap: {
    flex: 1
  }
});
