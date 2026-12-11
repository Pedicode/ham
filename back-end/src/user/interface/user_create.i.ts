import { Roles, UserState } from 'src/constanse/enums';

export interface IUserCreate {
  username: string;
  password: string;
  mobile: string;
  role: Roles;
  name: string;
  imageprofile: string;
  name_job?: string;
  filed?: string;
  description?: string;
  centrUsername?: string;
  creatorId?: string;
  state?: UserState;
}

export interface IUserUpdateProfileDto {
  mobile?: string;
  workshop?: string;
  name?: string;
  centrUsername?: string;
  lastimage?: string;
  username?: string;

  image?: string;
  role: string;
}
export interface IUserUSenameDto {
  username: string;
  lastimage?: string;
  image?: string;
}
export interface IUserUSenameDtoDriver {
  username?: string;
  name?: string;
  mobile?: string;
  id: string;
  lastimage?: string;
  image?: string;
}
export interface IUserAccessUser {
  name: string;
  mobile: string;
  state?: UserState;
}
