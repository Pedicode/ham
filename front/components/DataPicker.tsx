import Colors from "@/constants/Colors";
import { Size } from "@/constants/Size";
import { getShadowStyle } from "@/ui/shadow";
import moment from "jalali-moment"; // کتابخانه تاریخ شمسی
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { Button, Modal, Portal } from "react-native-paper";
import Label from "./Label";

interface Props {
  setSelectedDate: React.Dispatch<React.SetStateAction<string>>;
  selectedDate: string | undefined;
  setSelectedDateEng?: React.Dispatch<React.SetStateAction<string>>;
  hideInput?: boolean;
  visibleStd?: boolean;
  onClick?: boolean;
}

type ViewMode = "day" | "month" | "year";

const PersianCalendar = ({
  setSelectedDate,
  selectedDate,
  setSelectedDateEng,
  onClick = true,
  hideInput,
  visibleStd = false
}: Props) => {
  const [visible, setVisible] = useState(visibleStd);
  const [currentMonth, setCurrentMonth] = useState(moment().jMonth() + 1);
  const [currentYear, setCurrentYear] = useState(moment().jYear());
  const [viewMode, setViewMode] = useState<ViewMode>("day");

  // تاریخ امروز
  const today = moment().jDate();
  const todayMonth = moment().jMonth() + 1;
  const todayYear = moment().jYear();
  const todayFormatted = `${todayYear}/${todayMonth}/${today}`;

  useEffect(() => {
    setSelectedDate(selectedDate ? selectedDate : todayFormatted);
  }, []);

  useEffect(() => {
    setVisible(() => visibleStd);
  }, [visibleStd]);

  const daysInMonth = moment.jDaysInMonth(currentYear, currentMonth - 1);

  const startOfMonth = moment(
    `${currentYear}-${currentMonth}-01`,
    "jYYYY-jMM-jDD"
  ).startOf("jMonth");
  const startDay = startOfMonth.jDay();

  // گرید روزها
  const generateCalendarGrid = () => {
    const grid = [];
    for (let i = 0; i < startDay; i++) grid.push(null);
    for (let i = 1; i <= daysInMonth; i++) grid.push(i);
    return grid;
  };

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  const handleDaySelect = (day: number) => {
    const selectedPersianDate = `${currentYear}/${currentMonth}/${day}`;
    setSelectedDate(selectedPersianDate);

    const miladiDate = moment
      .from(selectedPersianDate, "fa", "YYYY/MM/DD")
      .locale("en")
      .format("YYYY-MM-DD");

    if (setSelectedDateEng) setSelectedDateEng(miladiDate);

    hideModal();
  };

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

  // سال‌ها (مثلا بازه 20 ساله نشون بدیم)
  const generateYears = () => {
    const start = todayYear - 50;
    return Array.from({ length: 100 }, (_, i) => start + i);
  };

  // حالت‌های مختلف رندر
  const renderContent = () => {
    if (viewMode === "year") {
      return (
        <FlatList
          data={generateYears()}
          numColumns={4}
          key={`year-${4}`} // 👈 وابسته به تعداد ستون‌ها
          keyExtractor={(item) => item.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.dayContainer}
              onPress={() => {
                setCurrentYear(item);
                setViewMode("month");
              }}
            >
              <Text style={styles.day}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      );
    }

    if (viewMode === "month") {
      return (
        <FlatList
          data={Array.from({ length: 12 }, (_, i) => i + 1)}
          numColumns={3}
          key={`month-${3}`} // 👈 وابسته به تعداد ستون‌ها
          keyExtractor={(item) => item.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.dayContainer}
              onPress={() => {
                setCurrentMonth(item);
                setViewMode("day");
              }}
            >
              <Text style={styles.day}>{getMonthName(item - 1)}</Text>
            </TouchableOpacity>
          )}
        />
      );
    }

    return (
      <FlatList
        data={generateCalendarGrid()}
        numColumns={6}
        key={`day-${6}`} // 👈 وابسته به تعداد ستون‌ها
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) =>
          item ? (
            <TouchableOpacity
              style={styles.dayContainer}
              onPress={() => handleDaySelect(item)}
            >
              <Text style={styles.day}>{item}</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.dayContainer} />
          )
        }
      />
    );
  };

  return (
    <>
      <Pressable style={styles.container} onPress={onClick ? showModal : null}>
        {selectedDate ? <Label lable={selectedDate} type="caption" /> : ""}
        <Portal>
          <Modal
            visible={visible}
            onDismiss={hideModal}
            contentContainerStyle={styles.modal}
          >
            <Text style={styles.title}>انتخاب تاریخ</Text>
            <Button
              mode="text"
              onPress={hideModal}
              style={{ position: "absolute", top: 0, width: 30, height: 60 }}
            >
              <Text style={{ fontFamily: "Shabnam" }}>بستن</Text>
            </Button>

            {/* سرصفحه تقویم */}
            <View style={styles.header}>
              {viewMode === "day" && (
                <>
                  <TouchableOpacity
                    onPress={() => {
                      if (currentMonth === 1) {
                        setCurrentMonth(12);
                        setCurrentYear((y) => y - 1);
                      } else setCurrentMonth((m) => m - 1);
                    }}
                  >
                    <Text style={styles.arrow}>←</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => setViewMode("year")}>
                    <Text style={styles.month}>
                      {getMonthName(currentMonth - 1)} {currentYear}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      if (currentMonth === 12) {
                        setCurrentMonth(1);
                        setCurrentYear((y) => y + 1);
                      } else setCurrentMonth((m) => m + 1);
                    }}
                  >
                    <Text style={styles.arrow}>→</Text>
                  </TouchableOpacity>
                </>
              )}

              {viewMode === "month" && (
                <TouchableOpacity onPress={() => setViewMode("year")}>
                  <Text style={styles.month}>{currentYear}</Text>
                </TouchableOpacity>
              )}

              {viewMode === "year" && (
                <Text style={styles.month}>انتخاب سال</Text>
              )}
            </View>

            {/* محتوا */}
            {renderContent()}
          </Modal>
        </Portal>
      </Pressable>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: Size.mobile.input.height,
    borderRadius: 8,
    backgroundColor: Colors.dark.input_back,
    ...getShadowStyle(),
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.dark.bordr_or,
    borderStyle: "dashed",
    flexDirection: "row-reverse",
    paddingHorizontal: 10,
    justifyContent: "center",
    alignItems: "center"
  },
  modal: {
    backgroundColor: "white",
    padding: 20,
    margin: 20,
    borderRadius: 10,
    width: 320,
    height: 400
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
    margin: 5,
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#f7f7f7"
  },
  day: {
    fontSize: 16,
    fontFamily: "Shabnam"
  }
});

export default PersianCalendar;
