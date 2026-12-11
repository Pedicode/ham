import moment from "jalali-moment";

export const convertToPersianDateTime = (isoDateTime: string): string => {
  return isoDateTime
    ? moment(isoDateTime)
        .utcOffset("+03:30") // Adjust for Tehran timezone
        .locale("fa") // Persian locale
        .format("YYYY/MM/DD HH:mm:ss")
    : "مشخص نشده"; // Date and time format
};

export const convertToPersianDateTime2 = (input: string): string => {
  const date = new Date(input);

  if (isNaN(date.getTime())) return "مشخص نشده";

  return moment(date).locale("fa").format("YYYY/MM/DD HH:mm:ss");
};
/**
 * Convert Jalali date string to Gregorian JS Date, merged with time
 * @param jalaliDateStr string like "1404/03/31"
 * @param time Date object containing the time
 * @returns Merged JavaScript Date
 */
export function convertJalaliToGregorianDateWithTime(
  jalaliDateStr: string,
  time: Date
): Date | null {
  const momentDate = moment.from(jalaliDateStr, "fa", "YYYY/MM/DD");

  if (!momentDate.isValid()) return null;

  const gregorian = momentDate
    .locale("en")
    .hour(time.getHours())
    .minute(time.getMinutes())
    .second(time.getSeconds());

  return gregorian.toDate(); // JavaScript Date
}

export const convertTo24Hour = (time12h: string): number => {
  const [time, modifier] = time12h.trim().split(/\s+/); // e.g., "8:00:00", "PM"
  const [hourStr] = time.split(":");
  let hour = parseInt(hourStr, 10);

  if (modifier.toLowerCase() === "pm" && hour !== 12) {
    hour += 12;
  } else if (modifier.toLowerCase() === "am" && hour === 12) {
    hour = 0;
  }

  return hour;
};

export function getTimeRemaining(dateen: Date | string): {
  days: number;
  hours: number;
  minutes: number;
  isPast: boolean;
} {
  const now = moment(); // اکنون (میلادی)
  const target = moment(dateen); // تاریخ میلادی

  const isPast = target.isBefore(now);

  const duration = moment.duration(target.diff(now));

  const days = Math.floor(duration.asDays());
  const hours = Math.floor(duration.asHours()) % 24;
  const minutes = Math.floor(duration.asMinutes()) % 60;

  return {
    days: Math.abs(days),
    hours: Math.abs(hours),
    minutes: Math.abs(minutes),
    isPast
  };
}
