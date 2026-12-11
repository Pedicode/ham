import { Roles } from 'src/constanse/enums';

export function generateUniqueCode(param: Roles): string {
  const timestamp = Date.now().toString(36); // تاریخ برحسب میلی‌ثانیه در base36
  const random = Math.floor(Math.random() * 1296) // عدد رندوم تا 36^2
    .toString(36) // تبدیل به base36
    .padStart(2, '0'); // همیشه 2 رقمی باشه
  return (timestamp + random).slice(-10).toUpperCase(); // convert to base36 (0-9, a-z)
  switch (param) {
    case Roles.DRIVER:
      return `D${random}`; // take last 7 characters
    case Roles.FLEETMANAGER:
      return `F${random}`; // take last 7 characters
    case Roles.REPAIRMANAGER:
      return `R${random}`; // take last 7 characters
    case Roles.THECHNECIAN:
    case Roles.ADMIN:
      return `A${random}`; // take last 7 characters
    default:
      throw new Error('Invalid code type');
  }
}
