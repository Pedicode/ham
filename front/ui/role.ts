export const getRole = (role: string) => {
  switch (role) {
    case "technecian":
      return "تکنسین";
    case "adminhydrofix":
      return "ادمین";
    case "fleetmanager":
      return "سازمان";
    case "repairmanager":
      return "تعمیرگاه";
    case "driver":
      return "راننده";
    case "employment":
      return "کارمند";
    default:
      break;
  }
};
