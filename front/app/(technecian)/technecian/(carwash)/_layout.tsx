import AddCarwash from "@/components/AddCarwash";
import AddCircle from "@/components/AddCircle";
import HeaderBack from "@/components/HeaderBack";
import Label from "@/components/Label";
import CustomTabBar from "@/components/TabButton";
import Colors from "@/constants/Colors";
import { setFormt } from "@/redux/slices/Form.slice";
import { router, Tabs } from "expo-router";
import { Image, StyleSheet, useWindowDimensions, View } from "react-native";
import { useDispatch } from "react-redux";
export default function TabLayout() {
  const dispathc = useDispatch();
  const onPresssHandler = () => {
    dispathc(
      setFormt({
        content: <AddCarwash />,
        title: "اضافه کردن ماشین",
        descript: ""
      })
    );
    router.push("/form");
  };
  return (
    <View style={styles.container}>
      <HeaderBack>
        <View style={styles.row}>
          <Label lable="کارواش" type="subheader" />
          <Image
            source={require("@/assets/images/car-wash.png")}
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
        initialRouteName="doing"
      >
        <Tabs.Screen
          name="doing"
          options={{
            title: "وظایف آینده",
            sceneStyle: {
              backgroundColor: Colors.dark.background
            }
          }}
        />
        <Tabs.Screen
          name="done"
          options={{
            title: "انجام شده",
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
          bottom: 26,
          left: useWindowDimensions().width / 2 - 40,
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
