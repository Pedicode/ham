export interface LCSOLVEProblem {
  _id: string;
  typeproblem: string;
  reasonProblem: string[];
  waysProblem: string[];
}
export interface LCSOLVEProblemAdmin {
  typeproblem: string;
  reasonProblem: string[];
  waysProblem: string[];
}
export interface LCSKeep {
  _id?: string;
  typeService: string;
  howDoneService: string[];
}

export interface IUserAccessUser {
  _id: string;
  name: string;
  mobile: string;
  state?: string;
}
export interface IUserAccess {
  _id: string;
  accessUsers: IUserAccessUser[];
}

export interface DriverInfoG {
  name: string;
  imageprofile: string;
}

export interface MachineInfoG {
  _id: string;
  pelack: string[]; // e.g., ["11", "س", "111", "11"]
}

export interface GasEntry {
  _id: string;
  machineID: MachineInfoG;
  namegasstation: string;
  date: string;
  time: string;
  kilometer: number;
  gasamount: number;
  disc: string;
  createdAt: string; // or Date if you prefer: Date;
  __v: number;
  drivers: DriverInfoG[];
}
export interface GasFleet {
  result: GasEntry[];
  report?: {
    label: string;
    value: number;
  }[];
}
export interface ReportDrimEntry {
  _id: string;
  machineID: MachineInfoG;
  date: string;
  director: string;
  place: string;
  kilometer: number;
  timeStart: Date;
  timeEnd: Date;
  disc: string;
  createdAt: string; // or Date if you prefer: Date;
  __v: number;
  drivers: DriverInfoG[];
}
