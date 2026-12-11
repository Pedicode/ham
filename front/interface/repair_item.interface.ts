import { IMedia } from "./request.interface";

export interface IReapirItemRequest {
  usernameReapir?: string;
  items: {
    id?: string;
    name: string;
    userRequest: TypeUser;
    status?: Activiation;
    description?: string;
  }[];
}
export enum TypeUser {
  FLEET = "fleet",
  DRIVER = "driver",
  REPAIR = "repair"
}
export enum Activiation {
  ACTIVE = "active",
  DISACTIVE = "disactive",
  UNKNOWN = "unkown",
  INITIAL_CONSIDERING = "initial_considering",
  FINISHED_INITIAL_CONSIDERING = "finished_initial_considering",
  REPAIRING = "repairing",
  FINISHED_REPAIRING = "finished_repairing"
}
export enum RepairEnumStatus {
  REQUEST_TO_FLEET = "request_to_fleet",
  REQUEST_TO_REPAIR_MANAGER = "request_to_repairmanager",
  ACCEPT_BY_DRIVER_SEND_DATE = "accept_by_driver_send_date",

  ACCEPT_BY_FLEETER_MANAGER_SEND_DATE = "accept_by_fleetrmanager_send_date",
  ACCEPT_BY_REPAIR_MANAGER_SEND_DATE = "accept_by_repairmanager_send_date",
  NOT_ACCEPTABLE_BY_FLEET = "not_acceptable_by_fleet",
  NOT_ACCEPTABLE_BY_REPAIR_MANAGER = "not_acceptable_by_repairmanager",
  FINISHED_REPAIRING = "finished_repairing",
  REPAIRING = "repairing",
  DELIVERING = "delivering",
  DELIVERED = "delivered",
  COMTOGET = "contoget",
  ACCEPT_REPAIR_CHEKING = "accept_repair_checking",
  SEND_CHEKLIST_FOR_ACCEPT = "send_checklist_to_accept",
  ACCEP_TO_REPAIRING = "accept_to_repairing",
  CANCEL_BY_REQUESTER = "cancel_by_requester",
  ARCHIVE = "arcive"
}

export enum TypeOfConside {
  INITIAL = "initial",
  REPAIRING = "repairing"
}
export interface IRequestRepairList {
  name: string;
  description?: string;
  userRequest: TypeUser;
}
export interface IRequestRepairUpdate {
  idr: string;
  request: IRequestRepairList[];
}
export interface ISendToRepair {
  idr: string;
  idt: string;
  date: string;
}

export interface ITechnicianDetails {
  _id: string; // Technician's unique identifier
  uid: string; // User ID associated with the technician
  name: string; // Technician's name
  imageprofile: string; // URL to the technician's profile image
  filed: string; // Technician's field of expertise
  description: string; // Description or bio of the technician
  createdAt: string; // Creation date in ISO format
}

export interface IAmarRepair {
  repairing: number;
  finished_repairing: number;
  delivery: number;
}
export interface RequestCustomer {
  _id: string;
  idDriver?: {
    _id: string;
    name: string;
    imageprofile: string;
  };
  idFleet?: {
    _id: string;
    workshop: string;
    logo: string;
  };
}
export interface ICustomer {
  _id: string;
  count: number;
  fleetId: string;
  name: string;
  logo: string;
  type: string;
}
export interface ResultOfAccept {
  id?: string;
  _id?: string;
  status: string;
  type: string;
  title: string;
  description?: string;
}
export interface IAcceptForm {
  idr: string;
  result: ResultOfAccept[];
  media?: IMedia[];
  statusFirs?: string;
  statuslast?: string;
  _id?: string;
}

export interface ResponseAccept {
  _id: string;
  result: ResultOfAccept[];
  media?: IMedia[];
  statusFirs?: string;
  statuslast?: string;
}

export interface ICustomerAmar {
  request_to_repairmanager: number;
  repairing: number;
  delivery: number;
  finished_repairing: number;
  delivered: number;
  cancel_by_requester: number;
}

export interface IRepairItem {
  _id: string;
  machineID: string;
  machineInfo: {
    pelack: string[];
    _id: string;
  };
}
export interface EmplyeUser {
  _id: string;
  uid: {
    _id: string;
    username: string;
    mobile: string;
  };
  name: string;
  imageprofile: string;
  semat: string;
  status: "active" | "inactive" | string; // you can narrow down if you know all statuses
  createdAt: string; // ISO date string, can use `Date` if you parse it
}

export interface ITaskREsiveToday {
  _id: string;
  task: string;
  lastMessage: {
    contact: string;
    createdAt: string;
    sender: string;
    reciver: string;
  };
  date?: string;
  dateen?: string;
  status?: string;
  typetask?: string;
  createdAt: string;
}
