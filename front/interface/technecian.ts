import { Machine, MachineDetails, RepairRequest } from "./fleet.interface";
import { IMedia, RepairManagerDetails } from "./request.interface";

export interface IResponseWorkshop {
  _id: string;
  workshop: string;
  logo: string;
}

export interface CheckUp {
  _id: string;
  machineDetails: MachineDetails;
  machine: Machine;
  repairManagerDetails: RepairManagerDetails;
  request: IRequest[];
}

export interface IRequest {
  name: string;
  description: string;
  _id: string;
  considering: Considering[];
  statusReapirmanager: string;
}

export interface Considering {
  _id: string;
  title: string;
  description: string;
  feeRepairman: string;
  typeOfConsider: string;
  status: string;
  media: IMedia[];
}

export interface TechAmar {
  initial: number;
  finishedInitial: number;
  repairing: number;
}

export interface ReapringTechList {
  _id: string;
  machineDetails: MachineDetails;
  machine: Machine;
  repairManagerDetails: RepairManagerDetails; // Optional if it might not always be present
}

export interface ReapringTechOne {
  _id: string;
  requestRepairList: RepairRequest[];
  machineDetails: MachineDetails;
  machine: Machine;
  repairManagerDetails: RepairManagerDetails;
  // Optional if it might not always be present
}
export interface ICarwash {
  media: IMedia[]; // Array of media items
  metamedia?: string;
  pelack: string;
  repairManagerId: string;
}

export interface IResponseCarwashTech {
  _id: string;
  operationDoing: operationDoing;
  pelack: string[];
}
export interface operationDoing {
  befor: string;
  beformedia: IMedia[];
  status: string;
  _id: string;
  aftermedia: IMedia[];
  afterDate?: string;
  duration?: string;
  createdAt: string;
}
export interface IAllResponseCarwashTech {
  _id: string;
  operationDoing: operationDoing[];
  pelack: Array<string>;
  nameTech?: string;
  imageprofile?: string;
}
export interface IUpadateCarwash {
  media: IMedia[]; // Array of media items
  _id: string;
  metamedia?: string;
  idOperation: string;
  startTime: string;
}

export interface IServices {
  _id?: string;
  service: string;
  nameGoods: string;
  fee?: string;
  deline?: number;
  needChange?: number;
  allarmStatus: string;
}

// export interface IOperation {
//   Services: IServices[];
//   kilometer: number;
// }

export interface IChangeOil {
  uidTech?: string;
  machineID: string;
  fleetmanager?: string;
  repairManagerId?: string;
  operations: IOperation[];
}

//-------------
export interface IService {
  _id: string;
  service: string;
  nameGoods: string;
  deline: number;
  fee?: string;
  needChange: number;
  allarmStatus?: string;
  createdAt: string; // ISO date string
}

export interface IOperation {
  _id: string;
  Services: IService[];
  kilometer: number;
  status: string;
  createdAt: string; // ISO date string
}

export interface IChangeOilRecord {
  _id: string;
  operations: IOperation[];
  createdAt: string; // ISO date string
  latestOperationDate?: string; // Optional, in case it doesn't exist in some results
  workshop?: string; // Optional, in case it doesn't exist in some results
  pelack: string[];
  operationCount: number;
}

export interface IAllertChangeOil {
  _id: string;
  operations: IOperation[];
}
export interface ICarwashList {
  _id: string;
  operations: operationDoing[];
}
