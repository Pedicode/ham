import React from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import EmptyList from "./EmptyList";

interface AnimatedFlatListProps<T> {
  data: T[] | undefined;
  isLoading: boolean;
  isFetching?: boolean;
  refetch?: () => void;
  numColumns?: number;
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactNode;
  keyExtractor: (item: T, index: number) => string;
  emptyText?: string;
  contentContainerStyle?: StyleProp<ViewStyle>;
}

function AnimatedFlatList<T>({
  data,
  isLoading,
  isFetching,
  refetch,
  numColumns,
  contentContainerStyle,
  renderItem,
  keyExtractor,
  emptyText = "موردی یافت نشد."
}: AnimatedFlatListProps<T>) {
  const renderAnimatedItem = ({ item, index }: { item: T; index: number }) => (
    <Animated.View entering={FadeInUp.delay(index * 80)}>
      {renderItem({ item, index })}
    </Animated.View>
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007aff" />
        <Text style={styles.loadingText}>در حال بارگذاری...</Text>
      </View>
    );
  }

  if (!data || data.length === 0) {
    return (
      <EmptyList
        title={`نتیجه ای یافت نشد`}
        style={{ width: "100%", height: "100%" }}
      />
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={keyExtractor}
      renderItem={renderAnimatedItem}
      numColumns={numColumns}
      contentContainerStyle={[styles.listContainer, contentContainerStyle]}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      refreshControl={
        refetch ? (
          <RefreshControl refreshing={!!isFetching} onRefresh={refetch} />
        ) : undefined
      }
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    marginTop: 90,
    paddingVertical: 8,
    paddingBottom: 16,
    zIndex: 1
  },
  separator: {
    height: 12
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24
  },
  loadingText: {
    marginTop: 10,
    color: "#555",
    fontSize: 16
  },
  emptyText: {
    color: "#777",
    fontSize: 16
  }
});

export default AnimatedFlatList;
