import AddCircle from "@/components/AddCircle";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import CustomTabBar from "@/components/TabButton";
import Colors from "@/constants/Colors";
import { router, Tabs } from "expo-router";
import { Image, StyleSheet, View } from "react-native";
export default function TabLayout() {
  const onPresssHandler = () => {
    router.push("/technecian/addChangeOil");
  };
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="تعویض روغن" type="subheader" />
          <Image
            source={require("@/assets/images/car-oil.png")}
            style={styles.image}
          />
        </View>
      </HeaderBack>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: Colors.dark.background
          }
        }}
        tabBar={(props) => <CustomTabBar {...props} />}
        initialRouteName="doingchangeoil"
      >
        <Tabs.Screen
          name="doingchangeoil"
          options={{
            title: "لیست تعویض",
            sceneStyle: {
              backgroundColor: Colors.dark.background
            }
          }}
        />
      </Tabs>

      <AddCircle
        presssHandler={onPresssHandler}
        style={{
          alignSelf: "center",

          backgroundColor: Colors.dark.background
        }}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  image: {
    width: 32,
    height: 32
  },
  row: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center"
  },
  AddCircle: {
    bottom: 70
  }
});
