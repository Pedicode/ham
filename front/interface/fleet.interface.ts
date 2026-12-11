import {
  IAcceptFormMachin,
  IConsidering,
  IDateAction,
  IEquepmentList,
  IRepairment,
  IrequestArcive,
  RepairManagerDetails
} from "./request.interface";
import { IOperation, operationDoing } from "./technecian";

export interface IResponseDriverList {
  _id?: string;
  uid?: {
    _id: string;
    username: string;
    mobile: string;
  };
  name: string;
  imageprofile: string;
  createdAt?: string;
}

export interface IUnits {
  _id: string;
  name: string;
  logo: string;
  workshop: string;
}
export interface ITechniciansDetails {
  _id: string;
  name: string;
  imageprofile: string;
  filed: string;
}

export interface RepairRequest {
  name: string;
  description: string;
  userRequest: string;
  status: string;
  _id: string;
  createdAt: string;
  uidTechnicianDetails?: ITechniciansDetails[];
  considering?: IConsidering[];
  equepmentList?: IEquepmentList[];
  repairment?: IRepairment[];
  statusReapirmanager?: string;
}

export interface CheckupRedaerFleet {
  request: {
    _id: string;
    requestRepairList: RepairRequest[];
    createdAt: string;
  };
  totalFinalFee: number;
}

interface LastStatus {
  status: string;
  uidRequest: string;
  _id: string;
  createdAt: string;
}

export interface KilometerDetails {
  kilometer: number;
  _id: string;
  createdAt: string;
  updateAt: string;
}

export interface MachineDetails {
  _id: string;
  machineID: string;
  pelack: string[];
  description: string;
  kilometers: KilometerDetails;
}

export interface Machine {
  _id: string; // Machine ID
  typeMachein: string; // Type of machine (e.g., "کامیون")
  type: string; // Machine type (e.g., "جرثقیل")
  description: string; // Description of the machine
  model: string; // Machine model (e.g., "بنز")
  image: string; // URL to the machine image
  createdAt?: string; // Date in ISO format
  updateAt?: string; // Date in ISO format
  __v: number; // Version key
}

interface DriverDetails {
  name: string;
  imageprofile: string;
}

export interface RepairRequestData {
  _id: string;
  requestRepairList: RepairRequest[];
  createdAt: string;
  lastStatus: LastStatus;
  machineDetails: MachineDetails;
  machine: Machine;
  driverDetaile: DriverDetails;
  dateAction?: IDateAction;
  fleetManagerDetails?: ManagerInfo;
  acceptMachin?: IAcceptFormMachin;
}

export interface CheckupReader {
  request: RepairRequestData;
  totalFinalFee: number;
  totalTechFee: number;
  totalFinalFeeAfter?: number;
}

export interface Repairing {
  request: {
    _id: string;
    requestRepairList: RepairRequest[];
    createdAt: string;
  };
  feeEquempment: {
    organ?: string;
    final: string;
  };
  feeRepairing: {
    tecknecian?: string;
    final: string;
  };
  totalFinalFee: number;
  totalTechFee?: number;
  totalFinalFeeAfter?: number;
}
export interface RepairingFleet {
  request: {
    _id: string;
    requestRepairList: RepairRequest[];
    repairManagerDetails?: RepairManagerDetails; // Optional if it might not always be present
    machineDetails: MachineDetails;
    machine: Machine;
    driverDetaile: DriverDetails[];
    createdAt: string;
    dateAction: IDateAction;
    acceptMachin?: IAcceptFormMachin;
    delivery?: {
      nameOther: string;
      kilometer: string;
    };
    lastStatus: LastStatus;
  };
  feeEquempment: {
    organ?: string;
    final: string;
  };
  feeRepairing: {
    tecknecian?: string;
    final: string;
  };
  totalFinalFee: number;
  totalTechFee?: number;
  totalFinalFeeAfter?: number;
}

export interface ManagerInfo {
  workshop: string;
  logo: string;
}
export interface DriverMAchine {
  machineID: {
    _id: string;
    machineID: string;
    pelack: string[];
    model?: string;
    image?: string;
    description: string;
    typeMachein?: string;
    type?: string;
  };
  kilometers: KilometerDetails;
  driverId?: {
    uid: string;
    status: string;
  }[];
  pelack: string[];
  _id: string;
  status: string;
}

export interface IStatusAmar {
  request_to_fleet: number;
  repairing: number;
  delivery: number;
  delivered: number;
  finished_repairing: number;
  drivers: number;
  machines: number;
}
interface DriverId {
  uid: string; // Assuming this is the user's ID
  status: string; // e.g., "active"
  _id: string; // Driver's ID
  createdAt: string; // Date in ISO format
}

interface Kilometer {
  kilometer: number;
  _id: string; // Kilometer entry ID
  createdAt: string; // Date in ISO format
}

export interface MachineUser {
  _id: string; // Machine user ID
  machineID: Machine; // Populated Machine document
  pelack: string[]; // Array of pelack (could be license plates)
  description: string; // Description (e.g., additional info)
  driverId: DriverId[]; // Array of driver IDs
  kilometers: Kilometer[]; // Array of kilometer records
  createdAt: string; // Date in ISO format
  updateAt: string; // Date in ISO format
  __v: number; // Version key
}

export interface FleetManager {
  _id: string; // Fleet Manager ID
  machines: MachineUser[]; // Array of machine users
  createdAt: string; // Date in ISO format
  updateAt: string; // Date in ISO format
}

export interface ICountMachinFleet {
  count: number;
  label: string;
  image: string;
}

export interface IMachinDitails {
  machine: {
    pelack: string[];
    kilometers: KilometerDetails;
  };
  drivers: { name: string; imageprofile: string }[];
  carwash: [{ operations: operationDoing[] }];
  chaingeOil: [{ operations: IOperation[] }];
  request: IrequestArcive[];
}

export interface IUnitAllMachine {
  counts: ICountMachinFleet[];
  machines: MachineUnit[];
  fleet: {
    workshop: string;
    logo: string;
  };
}

export interface MachineUnit {
  _id: string;
  machineID: MachineIDUnit;
  pelack: [string, string, string, string]; // You can generalize to string[] if not fixed length
  kilometers: Kilometer;
  status: string;
}

interface MachineIDUnit {
  _id: string;
  typeMachein: string;
  type: string;
  description: string;
  model: string;
  image: string;
}

export interface ReportMachine {
  _id: string;
  uid: string;
  machineID: {
    _id: string;
    pelack: string[];
  };
  date: string; // شمسی: "1404/4/27"
  timeStart: string; // ISO string
  timeEnd: string; // ISO string
  kilometer: number;
  disc: string;
  director: string;
  place: string;
  createdAt: string; // ISO string
}

export interface AmarFleet {
  grouped: {
    _id: string;
    count: number;
  }[];
  totalCount: number;
}
