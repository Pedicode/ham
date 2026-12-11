import { ITechniciansDetails } from "./fleet.interface";
import { Activiation, TypeUser } from "./repair_item.interface";

export interface RequestRepairDetails {
  _id: string;
  requestRepairList: RepairItem[];
  createdAt: string; // ISO date string
  lastStatus: LastStatus;
  dateAction?: IDateAction;
  repairManagerDetails?: RepairManagerDetails; // Optional if it might not always be present
  machineDetails?: { owner: boolean };
  fleetManagerDetails?: FleetManagerDetails;
  delivery?: {
    nameOther: string;
    kilometer: string;
    listAcceptItemRepaired: any[];
    createdAt: string;
  };
  totalFinalFee?: string;
  acceptMachin?: IAcceptForm;
  // Optional if it might not always be present
}

export interface IRepairdList {
  result: RequestRepairDetails[];
  owner: boolean;
}
export interface IDateAction {
  finishedAt: string;
  acceptanceAt: string;
  sendToRepairAt: string;
}

export interface RepairItem {
  name: string; // e.g., "تعمیرات موتور و سیستم سوخت‌رسانی"
  description: string; // e.g., "mssss"
  status: string; // e.g., "active"
  userRequest: string; // e.g., "active"
  _id: string;
  createdAt: string; // ISO date string
  considering?: IConsidering[]; // Optional
  equepmentList?: IEquepmentList[]; // Optional
  repairment?: IRepairment[]; // Optional
  uidTechnicianDetails?: ITechniciansDetails[];
  statusReapirmanager?: string;
}

export interface LastStatus {
  status: string; // e.g., "request_to_fleet"
  uidRequest: string; // User ID of the requester
  _id: string;
  createdAt: string; // ISO date string
}

export interface RepairManagerDetails {
  workshop: string; // e.g., "هیدرو الوند مرکزی"
  logo: string; // URL to the workshop's logo
}
export interface FleetManagerDetails {
  workshop: string; // e.g., "هیدرو الوند مرکزی"
  logo: string; // URL to the workshop's logo
}

export interface IRequestRepairList {
  name: string;
  description?: string;
  status?: Activiation;
  userRequest: TypeUser;
  createdAt?: Date;
  idr?: string;
}
export interface IConsidering {
  _id: string;
  title: string; // Required and unique
  description?: string; // Optional
  feeRepairman?: string; // Optional
  finalfee?: string; // Optional
  media?: IMedia[]; // Optional
  typeOfConsider: TypeOfConside; // Required
  status: Activiation; // Required, defaults to Activiation.ACTIVE
  createdAt: Date; // Required
}

export interface IMedia {
  _id: string;
  description?: string; // Optional since no required is specified
  type?: string; // Optional
  path?: string; // Optional
  createdAt: Date; // Required
}

export enum TypeEquepment {
  NEW = "new",
  SECOND_HAND = "secondـhand"
}

export enum TypeTask {
  TODAY = "today",
  CALLENDER = "Callender",
  Roteen = "roteen"
}

export enum TypeOfConside {
  INITIAL = "initial",
  REPAIRING = "repairing"
}
export interface IEquepmentList {
  _id: string;
  name: string;
  description?: string;
  type?: TypeEquepment;
  orginalfee?: string;
  finalfee?: string;
  media?: IMedia[];
  createdAt?: Date;
}

export interface IRepairment {
  _id: string;
  title: string;
  description?: string;
  feeRepairman?: string;
  finalfee?: string;
  media?: IMedia[];
  startAt: string;
  endAt?: string;
  createdAt?: Date;
}

export interface ISubGroup {
  _id?: string;
  name: string;
  typeMachine: string[];
  createdAt?: Date;
}

export interface IChekListForm {
  _id?: string;
  repairManagerId?: string;
  title: string;
  sugroup: ISubGroup[];
  createdAt?: Date;
}

export interface IMachineType {
  _id?: string;
  repairManagerId?: string;
  name: string;
  createdAt?: Date;
}

export interface ResultOfAccept {
  _id: string;
  status: string;
  type: string;
  title: string;
  description?: string;
}
export interface IAcceptForm {
  _id: string;
  type: string;
  statusFirs: string;
  statuslast: string;
  media?: IMedia[];
  result: ResultOfAccept[];
}
export interface IAcceptFormMachin {
  _id: string;
  result: ResultOfAccept[];
  statusFirs: string;
  statuslast: string;
  media?: IMedia[];
}
export interface IFee {
  feeEquempment: string;
  feeRepairing: string;
}

export interface IrequestArcive {
  requestRepairList: RepairItem[];
  status: { status: string; createdAt: string }[];
  dateAction: IDateAction;
  acceptMachin?: IAcceptFormMachin;
  delivery?: {
    nameOther: string;
    kilometer: string;
    listAcceptItemRepaired: any[];
    createdAt: string;
  };
  repairManagerId: {
    workshop: string;
    logo: string;
  };
  createdAt: string;
  _id: string;
}
