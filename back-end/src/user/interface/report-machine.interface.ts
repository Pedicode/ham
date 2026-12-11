export interface IReportMachine {
  uid: string;
  machineID: string;
  date: string;
  timeStart: Date; // 👈 تغییر از string به Date
  timeEnd: Date; // 👈 تغییر از string به Date
  kilometer: number;
  disc: string;
  director: string;
  place: string;
}
