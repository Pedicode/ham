import Colors from "@/constants/Colors";
import { getRTLStyle } from "@/ui/rtl";
import { getShadowStyle } from "@/ui/shadow";
import moment from "jalali-moment"; // کتابخانه تاریخ شمسی
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import Label from "./Label";

interface Props {}

const ReportCalender = ({}: Props) => {
  const [currentMonth, setCurrentMonth] = useState(moment().jMonth() + 1); // 0-indexed در moment.jMonth()
  const [currentYear, setCurrentYear] = useState(moment().jYear()); // سال شمسی فعلی

  // تاریخ امروز به صورت پیش‌فرض
  const today = moment().jDate();
  const todayMonth = moment().jMonth() + 1; // ماه جاری
  const todayYear = moment().jYear(); // سال جاری
  const todayFormatted = `${todayYear}/${todayMonth}/${today}`;

  // تعداد روزهای ماه جاری شمسی
  const daysInMonth = moment.jDaysInMonth(currentYear, currentMonth - 1);

  // شروع روز از هفته (برای اینکه روز اول ماه در کدام روز از هفته باشد)
  const startOfMonth = moment(
    `${currentYear}-${currentMonth}-01`,
    "jYYYY-jMM-jDD"
  ).startOf("jMonth");
  const startDay = startOfMonth.jDay(); // هفته در تقویم شمسی از شنبه شروع می‌شود.

  // تابعی برای تولید روزهای تقویم
  const generateCalendarGrid = () => {
    const grid = [];

    // اضافه کردن روزهای خالی برای شروع ماه
    for (let i = 0; i < startDay; i++) {
      grid.push(null);
    }

    // اضافه کردن روزهای ماه
    for (let i = 1; i <= daysInMonth; i++) {
      grid.push(i);
    }

    return grid;
  };

  // تابع برای نشان دادن مودال

  // تابع برای انتخاب روز
  const handleDaySelect = (day: number) => {
    const selectedPersianDate = `${currentYear}/${currentMonth}/${day}`;
  };

  // نمایش ماه به زبان فارسی
  const getMonthName = (monthIndex: number) => {
    const monthNames = [
      "فروردین",
      "اردیبهشت",
      "خرداد",
      "تیر",
      "مرداد",
      "شهریور",
      "مهر",
      "آبان",
      "آذر",
      "دی",
      "بهمن",
      "اسفند"
    ];
    return monthNames[monthIndex];
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() =>
            setCurrentMonth((prev) => (prev === 1 ? 12 : prev - 1))
          }
        >
          <Text style={styles.arrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.month}>
          {getMonthName(currentMonth - 1)} {currentYear}
        </Text>
        <TouchableOpacity
          onPress={() =>
            setCurrentMonth((prev) => (prev === 12 ? 1 : prev + 1))
          }
        >
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>

      {/* گرید تقویم */}
      <FlatList
        data={generateCalendarGrid()}
        numColumns={6}
        contentContainerStyle={{
          ...getRTLStyle()
        }}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) =>
          item ? (
            <TouchableOpacity
              style={styles.dayContainer}
              onPress={() => item && handleDaySelect(item)}
            >
              <Label lable={item} type="caption" />
            </TouchableOpacity>
          ) : (
            <View style={styles.dayContainer} />
          )
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 8,
    backgroundColor: Colors.dark.input_back,
    ...getShadowStyle(),
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.dark.bordr_or,
    borderStyle: "dashed",
    paddingHorizontal: 10,
    justifyContent: "center",
    alignItems: "center"
  },

  title: {
    fontSize: 20,
    marginBottom: 10,
    textAlign: "center",
    fontFamily: "Shabnam-Bold"
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    alignItems: "center"
  },
  arrow: {
    fontSize: 30
  },
  month: {
    fontSize: 18,
    fontFamily: "Shabnam"
  },
  dayContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    margin: 3,
    borderRadius: 20
  },
  day: {
    fontSize: 16,
    fontFamily: "Shabnam"
  }
});

export default ReportCalender;
