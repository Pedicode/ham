export enum UserType {
  DRIVER = "driver",
  FLEETMANAGER = "fleetmanager",
  REPAIRMANAGER = "repairmanager",
  THECHNECIAN = "technecian"
}

export interface TUser {
  username: string;
  password: string;
  mobile: string;
  imageprofile?: any;
  name: string;
  role: string;
  creatorId?: string;
  state?: UserState;
}
export interface TDriver extends TUser {}
export interface TFleetManager extends TUser {
  workshop: string;
}
export interface TRepairManager extends TUser {
  workshop: string;
  centrUsername?: string;
}
export interface TSendDataUserCreate extends TUser {
  workshop?: string;
  filed?: string;
  description?: string;
  centrUsername?: string;
}

export interface IResponse {
  statuse: number;
  message: string;
}

export interface ITechnician extends TUser {
  filed?: string;
  description?: string;
  centrUsername?: string;
}

export interface IUserUpdateProfileDto {
  mobile?: string;
  workshop?: string;
  name?: string;
  centrUsername?: string;
  lastimage?: string;
  image: any;
}
export enum UserState {
  ACTIVE = "active",
  INACTIVE = "disactive",
  PENDING = "pending",
  BANNED = "banned"
}

export interface IAccound {
  _id: string;
  username: string;
  role: string;
}

export interface AmarTask {
  doneTasks: number;
  todayTasks: number;
  routineTasks: number;
  consideringTasks: number;
  callenderTasks: number;
  overdueTasks: number;
}
