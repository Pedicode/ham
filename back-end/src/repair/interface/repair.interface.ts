import { Activiation, TypeEquepment, TypeOfConside } from 'src/constanse/enums';

export interface IMedia {
  description?: string; // Optional since no required is specified
  type?: string; // Optional
  path?: string; // Optional
}

export interface IEquepmentList {
  name: string; // Required and unique
  description?: string; // Optional
  type?: TypeEquepment; // Optional
  orginalfee?: string; // Optional
  finalfee?: string; // Optional
  startAt?: string;
  endAt?: string;

  media?: IMedia[]; // Optional
  createdAt: Date; // Required
}

export interface IRepairment {
  title: string; // Required and unique
  description?: string; // Optional
  feeRepairman?: string; // Optional
  finalfee?: string; // Optional
  media?: IMedia[]; // Optional
  startAt?: string; // Optional
  endAt?: string; // Optional
  createdAt: Date; // Required
  centrUsername?: string;
}

export interface IConsidering {
  idr?: string;
  idrequestItem?: string;
  idConsider?: string;
  title: string; // Required and unique
  description?: string; // Optional
  feeRepairman?: string; // Optional
  finalfee?: string; // Optional
  media?: IMedia[]; // Optional
  typeOfConsider: TypeOfConside; // Required
  // Required, defaults to Activiation.ACTIVE
}
export interface IDeleteChecup {
  idr: string;
  idrequestItem: string;
  idConsider: string;
  idImage: string;
  description?: string;
  // Required, defaults to Activiation.ACTIVE
}
export interface IDeleteConsildering {
  idr: string;
  idrequestItem: string;
  idConsider: string;
  status?: Activiation;
}
