export enum AllarmStatuse {
  PENDING = "pending",
  DONE = "done"
}

export enum TypeAllarmStatuse {
  DAILY = "daily",
  DATETIME = "datetime",
  UNKNOWN = ""
}
export interface IAllarm {
  _id?: string;
  uid?: string; // or `User` if you're populating
  type: TypeAllarmStatuse;
  status?: AllarmStatuse;
  date?: string;
  dateen?: string;
  time: string;
  message: string;
  createdAt?: string;
}
