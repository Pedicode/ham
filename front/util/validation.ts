export const isValidUsername = (username: string) => {
  const reg = /^[a-zA-Z0-9_-]+$/; // only allow letters, @, _, -
  return reg.test(username);
};

export function isValidPhone(phone: string): boolean {
  // Regex to check if the phone number starts with "09" and has exactly 11 digits
  const phoneRegex = /^09\d{9}$/;
  return phoneRegex.test(phone);
}
export function compairPassword(password: string, repassword: string): boolean {
  return password === repassword;
}
export function convertToEnglishNumbers(input: string): string {
  const persianNumbers = /[\u06F0-\u06F9]/g; // Persian numerals: ۰-۹
  const arabicNumbers = /[\u0660-\u0669]/g; // Arabic numerals: ٠-٩

  return input
    .replace(persianNumbers, (char) => String(char.charCodeAt(0) - 0x06f0))
    .replace(arabicNumbers, (char) => String(char.charCodeAt(0) - 0x0660));
}
