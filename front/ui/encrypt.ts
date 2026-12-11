// export const encrypt = (token: string) => {
//   return CryptoJS.AES.encrypt(
//     token,
//     process.env.EXPO_PUBLIC_SECRET_KEY || ""
//   ).toString();
// };

// export const decrypt = (token: string) => {
//   return CryptoJS.AES.decrypt(
//     token,
//     process.env.EXPO_PUBLIC_SECRET_KEY || ""
//   ).toString(CryptoJS.enc.Utf8);
// };

export const formatCurrencyIRR = (value: string | number): string => {
  const numericValue = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(numericValue)) return "۰ ریال"; // Default value if input is invalid
  return new Intl.NumberFormat("fa-IR", {
    style: "currency",
    currency: "IRR",
    minimumFractionDigits: 0
  }).format(numericValue);
};
export function convertPersianNumbersToEnglish(input: string): string {
  const persianNums = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  const arabicNums = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  const englishNums = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

  return input.replace(/[۰-۹٠-٩]/g, (char) => {
    const persianIndex = persianNums.indexOf(char);
    if (persianIndex !== -1) return englishNums[persianIndex];

    const arabicIndex = arabicNums.indexOf(char);
    if (arabicIndex !== -1) return englishNums[arabicIndex];

    return char;
  });
}
