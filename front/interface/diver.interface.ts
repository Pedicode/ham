export interface IModifyKilometer {
  machineID: string;
  kilometer: string;
}
export interface IModifyMachine {
  _id: string;
  machineID?: string;
  pelack?: string[];
  owner?: boolean;
  fleetmanager?: string;
}
