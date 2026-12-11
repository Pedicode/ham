import { Activiation } from 'src/constanse/enums';

export interface IAddMAchineFile {
  machineID: string;
  uidCreate: string;
  pelack: Array<string>;
  description: string;
  owner: boolean;
  kilometers: {
    kilometer: number;
  };
  driverId: {
    uid: string;
    // status: Activiation;
    // createdAt: Date;
  }[];
  fleetmanager?: string;
  subFleet?: string;
}
export interface IModifyKilometer {
  machineID: string;
  kilometer: string;
}
export interface IModifyMachine {
  _id: string;
  machineID?: string;
  pelack?: Array<string>;
  owner?: boolean;
  fleetmanager?: string;
}
