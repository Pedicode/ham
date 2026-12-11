import Colors from "@/constants/Colors";
import { Text, View } from "react-native";
import { PieChart } from "react-native-gifted-charts";

interface IDescriptChar {
  text: string;
  color: string;
}

interface Props {
  data: any;
  descript: IDescriptChar[];
  radius: number;
}

const RenderLegend = ({ text, color }: { text: string; color: string }) => {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: 10
      }}
    >
      <View
        style={{
          height: 15,
          width: 15,
          marginRight: 10,
          borderRadius: 4,
          backgroundColor: color || "white"
        }}
      />
      <Text style={{ fontSize: 12, fontFamily: "Shabnam" }}>{text || ""}</Text>
    </View>
  );
};

const PieChartView = ({ data, descript, radius }: Props) => {
  return (
    <View
      style={{ width: radius + 50, paddingHorizontal: 5, paddingVertical: 5 }}
    >
      <PieChart
        strokeColor={Colors.dark.back_strong_gray}
        strokeWidth={1}
        donut
        data={data}
        innerCircleColor={Colors.dark.chart_back}
        isAnimated
        animationDuration={300}
        radius={radius}
        showValuesAsLabels={true}
        textSize={16}
        fontStyle={"normal"}
        font="Shabnam-Bold"
      />

      <View
        style={{
          width: "100%",
          justifyContent: "space-evenly",
          marginTop: 10
        }}
      >
        {descript
          ? descript.map((item, index) => {
              return (
                <RenderLegend
                  color={item.color}
                  text={` ${data[index].value} ${item.text}`}
                  key={`items_${index + 1}`}
                />
              );
            })
          : null}
      </View>
    </View>
  );
};
export default PieChartView;
