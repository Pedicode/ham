import mongoose, { Types } from 'mongoose';
import { Activiation, RepairEnumStatus, TypeUser } from 'src/constanse/enums';
import { MachineUser } from 'src/schemas/machine/user.machine.schema';
import { Driver } from 'src/schemas/users/driver.schema';
import { FleetManager } from 'src/schemas/users/fleetmanager.schema';
import { Repairmanager } from 'src/schemas/users/repairmanager.schema';
import { User } from 'src/schemas/users/users.schema';
import {
  IConsidering,
  IEquepmentList,
  IMedia,
  IRepairment,
} from './repair.interface';
import { Media } from 'src/schemas/repair/repair.schema';

export interface IRequestRepairList {
  name: string;
  description?: string;
  userRequest: TypeUser;
  uidTechnician?: string[]; // Refers to `Technician`
  considering?: IConsidering[]; // Interface for Considering
  equepmentList?: IEquepmentList[]; // Interface for EquepmentList
  repairment?: IRepairment[]; // Interface for Repairment
  status?: Activiation;
  createdAt?: Date;
}

// export interface IRequestRepairList {
//   name: string;
//   description?: string;
//   status?: Activiation;
//   userRequest: TypeUser;
//   createdAt?: Date;
// }
export interface IRequestRepairUpdate {
  idr: string;
  request: IRequestRepairList[];
}

export interface IRequestRepairStatus {
  status: RepairEnumStatus;
  uidRequest: Types.ObjectId | User;
  createdAt?: Date;
}

export interface IDelivery {
  driverId?: Types.ObjectId | Driver;
  DtoD?: boolean;
  description?: string;
  createdAt?: Date;
}

export interface IDateAction {
  finishedAt?: Date;
  acceptanceAt?: Date;
  sendToRepairAt?: Date;
}

export interface IRequestRepair {
  machineID: Types.ObjectId | MachineUser;
  fleetId?: Types.ObjectId | FleetManager;
  driverId?: Types.ObjectId | Driver;
  uidRequest: Types.ObjectId | User;
  repairManagerId?: Types.ObjectId | Repairmanager;
  requestRepairList: IRequestRepairList[];
  status: IRequestRepairStatus[];
  delivery?: IDelivery;
  dateAction?: IDateAction;
  createdAt?: Date;
}
export interface IRequestByRepairMang {
  pelack: string;
  requestRepairList: IRequestRepairList[];
  kilometer: string;
  driverId: Types.ObjectId | Driver;
  status: IRequestRepairStatus[];
  uidRequest: Types.ObjectId | User;
}
export interface ISendToRepair {
  idr: string;
  idt: string;
  date: string;
}

export interface IFinishedInitialRequestTech {
  idrequest: string;
  idItem: string[];
}
export interface IFinishedRepairingItemTech {
  idrequest: string;
  requestListID: string;
}
export interface IFinalRequest {
  idr: string;
  status: RepairEnumStatus;
}
export interface IAcceptForm {
  idr: string;
  status: string;
}

export interface RepairRequest {
  idr: string; // ID of the repair
  idrequestItem: string; // ID of the request item
  title: string; // Title of the repair
  description: string; // Description of the repair
  feeRepairman: string; // Fee for the repairman (as a string)
  finalfee: string; // Final fee (as a string)
  startAt: string; // Start date/time
  endAt: string; // End date/time
  media: IMedia[]; // Array of media items
  metamedia?: string;
}

export interface EquepmentResponse {
  idr: string; // ID of the repair
  idrequestItem: string; // ID of the request item
  name: string; // Title of the repair
  description: string; // Description of the repair
  type: string; // Fee for the repairman (as a string)
  orginalfee: string; // Final fee (as a string)
  finalfee: string; // Start date/time
  media: IMedia[]; // Array of media items
  metamedia?: string;
}
