export function convertToEnglishDigits(input: string): string {
  const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';

  return input.replace(/[۰-۹٠-٩]/g, (d) => {
    const index = persianDigits.indexOf(d);
    if (index > -1) return index.toString();
    return arabicDigits.indexOf(d).toString();
  });
}

export function detectTextType(
  rawText: string,
): 'persian' | 'code' | 'mobile' | 'number' | 'unknown' {
  const text = convertToEnglishDigits(rawText); // نرمال‌سازی اعداد به انگلیسی

  const persianRegex = /^[\u0600-\u06FF\s]+$/; // فقط حروف فارسی و فاصله
  const codeRegex = /^[a-zA-Z0-9_-]+$/; // فقط ۷ کاراکتر: عدد یا حرف انگلیسی
  const numberRegex = /^[0-9]+$/; // فقط عدد
  const iranMobileRegex = /^09\d{11}$/; // شماره موبایل ایران

  if (iranMobileRegex.test(text)) {
    return 'mobile';
  } else if (codeRegex.test(text)) {
    return 'code';
  } else if (numberRegex.test(text)) {
    return 'number';
  } else if (persianRegex.test(rawText)) {
    return 'persian';
  } else {
    return 'unknown';
  }
}
