export function convertToEnglishDigits(input: string): string {
  const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';

  return input.replace(/[۰-۹٠-٩]/g, (d) => {
    const index = persianDigits.indexOf(d);
    if (index > -1) return index.toString();
    return arabicDigits.indexOf(d).toString();
  });
}

export function getReadableDuration(start: string, end: string): string {
  const startDate = new Date(start);
  const endDate = new Date(end);

  const diffMs = endDate.getTime() - startDate.getTime();

  if (diffMs < 0) return 'تاریخ پایان قبل از تاریخ شروع است';

  const seconds = Math.floor((diffMs / 1000) % 60);
  const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  let result = '';

  if (days > 0) result += `${days} روز، `;
  if (hours > 0 || result) result += `${hours} ساعت، `;
  if (minutes > 0 || result) result += `${minutes} دقیقه، `;
  result += `${seconds} ثانیه`;

  return result;
}
