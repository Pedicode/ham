import { Activiation, AllarmStatus } from 'src/constanse/enums';

export interface IServices {
  service: string;
  nameGoods: string;
  fee?: string;
  deline?: number;
  needChange?: number;
  allarmStatus: AllarmStatus;
}

export interface IOperation {
  Services: IServices[];
  kilometer: number;
}

export interface IChangeOil {
  uidTech?: string;
  kilometer?: string;
  machineID: string;
  fleetmanager?: string;
  repairManagerId?: string;
  operations: IOperation[];
}
