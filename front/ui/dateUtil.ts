import moment from "jalali-moment";

export function calculateWorkDuration(
  timeStart: string | Date,
  timeEnd: string | Date
): string {
  const start = new Date(timeStart);
  const end = new Date(timeEnd);

  const diffMs = end.getTime() - start.getTime();

  if (diffMs <= 0) return "0 دقیقه";

  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  return `${hours} ساعت و ${minutes} دقیقه`;
}
export const getHourMinute = (isoString: string): string => {
  const timePart = isoString.split("T")[1]; // مثل 10:25:26.017Z
  if (!timePart) return "";
  const [hour, minute] = timePart.split(":");
  return `${hour}:${minute}`;
};
function toGregorian(jy: number, jm: number, jd: number): Date {
  const g_d_m = [
    0,
    31,
    jy % 4 === 3 ? 30 : 29,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31
  ];
  let gy = jy + 621;
  let days = jd;

  for (let i = 1; i < jm; i++) {
    days += g_d_m[i];
  }

  const leap = (jy + 1) % 4 === 0;
  const march = leap ? 20 : 21;

  const gDate = new Date(Date.UTC(gy, 2, march));
  gDate.setUTCDate(gDate.getUTCDate() + days - 1);
  return gDate;
}
/**
 * مجموع روزهای گذشته از ابتدای سال برای یک تاریخ شمسی
 */
function totalDaysPassed(jy: number, jm: number, jd: number): number {
  const daysInMonth = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29];
  let total = jd;
  for (let i = 0; i < jm - 1; i++) {
    total += daysInMonth[i];
  }
  return total + jy * 365; // ساده‌سازی، دقت خوب برای اختلاف‌های نزدیک
}

/**
 * مقایسه یک تاریخ شمسی با امروز
 * @param jDate تاریخ شمسی مثل "1404/5/3"
 */
export function getTimeDiffFromNow(jDate: string): string {
  const [jy, jm, jd] = jDate.split("/").map(Number);

  // تاریخ مورد نظر
  const taskDays = totalDaysPassed(jy, jm, jd);

  // تاریخ امروز (می‌تونی دستی بزاری، یا از سیستم بگیری اگر شمسی بلد باشی)
  const todayShamsi = "1404/5/1"; // اینو می‌تونی از سیستم بگیری
  const [ty, tm, td] = todayShamsi.split("/").map(Number);
  const todayDays = totalDaysPassed(ty, tm, td);

  const diff = taskDays - todayDays;

  if (diff > 0) return `${diff} روز مانده`;
  if (diff < 0) return `${Math.abs(diff)} روز گذشته`;
  return "امروز";
}

export function candoGregorian(gDate: string): {
  status: boolean;
  message: string;
} {
  const today = moment(); // تاریخ امروز میلادی
  const targetDate = moment(gDate, "YYYY-MM-DD"); // تاریخ هدف به فرمت میلادی

  const diffDays = targetDate.diff(today, "days");

  if (diffDays > 0) return { status: false, message: `${diffDays} روز مانده` };
  if (diffDays < 0)
    return { status: false, message: `${Math.abs(diffDays)} روز گذشته` };
  return { status: true, message: "امروز" };
}
