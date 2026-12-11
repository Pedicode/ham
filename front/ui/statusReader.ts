export const statusReader = (status: string) => {
  switch (status) {
    case "request_to_fleet":
      return "درخواست تعمیر به نهاد مربوطه ارسال شد.درحال بررسی میباشد";
    case "request_to_repairmanager":
      return "درخواست تعمیر به تعمیرگاه ارسال شد.درحال بررسی میباشد";
    case "accept_by_repairmanager_send_date":
      return "درخواست از طرف تعمیرگاه پذیرفته شد.";
    case "accept_by_fleetrmanager_send_date":
      return "درخواست از طرف نهاد مربوطه پذیرفته شد.تاریخ فرستادن ماشین ارسال شد";
    case "not_acceptable_by_fleet":
      return "درخواست توسط نهاد رد شد";
    case "not_acceptable_by_repairmanager":
      return "درخواست توسط تعمیرگاه رد شد";
    case "finished_repairing":
      return "تعمیرات به اتمام رسید";
    case "repairing":
      return "درحال تعمیر";
    case "delivery":
      return "تحویل داده شد";
    case "cancel_by_requester":
      return "درخواست توسط درخواست کننده لغو شد";
    case "unkown":
      return "مشخص نشده است";
    case "active":
      return "پذیرفته است";
    case "disactive":
      return "پذیرفته نیست";
    case "fleet":
      return "نهاد/سازمان";
    case "driver":
      return "راننده";
    case "initial_considering":
      return "شروع چکاپ اولیه";
    case "finished_initial_considering":
      return "چکاپ اولیه انجام شد";
    case "repair":
      return "تعمیرگاه";
    case "new":
      return "نو";
    case "secondـhand":
      return "دست دوم";
    case "accept_by_repairmanager_send_machine":
      return "درخواست تعمیر از طرف تعمیرگاه پذیرفته شدودرانتظار تحویل ماشین میباشد";
    case "request_by_driver_send_date":
      return "درخواست تعمیر از طرف کارفرما ارسال شد";
    case "delivered":
      return "ماشین تحویل داده شد";
    case "repairing":
      return "اتمام تعمیر و درخواست تحویل ماشین";
    case "accept_to_repairing":
      return "پذیرش تعمیر";
    case "accept_repair_checking":
      return "ماشین در کارگاه میباشد تکنسین ها در حال بررسی ایراد ها هستند";
    case "send_checklist_to_accept":
      return "ارسال بررسی های انجام شده جهت تعمیر.";
    case "cancel_by_requester":
      return "تعمیرگاه در حال چک کردن ماشین می باشد ";
    default:
      return "وضیعت ناشناخته";
  }
};
