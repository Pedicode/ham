import { Roles } from 'src/constanse/enums';

export interface AddEmployeInput {
  name: string;
  mobile: string;
  semat: string;
  menu: string[];
  wid: string[];
  roles: Roles[];
  role?: Roles;
}
export interface AddEmployeGroup {
  name: string;
  id?: string;
  creator: string;
  members: string[];
}
export interface AddWorkshop {
  uid?: string;
  _id?: string;
  description?: string;
  name: string;
  type: string;
  city: string;
  address: string;
  code: string;
}
export interface EditEmployeInput {
  name: string;
  mobile: string;
  semat: string;
  id: string;
  // menu: string[];
  roles: string[];
  wid: string[];
  status: string;
}
export interface EditEmployeMenu {
  id: string;
  menu: string[];
}
export interface IAddConatc {
  eid: string;
}

export interface IAddSatuff {
  eid: string;
  sid: string;
  action: string;
}
