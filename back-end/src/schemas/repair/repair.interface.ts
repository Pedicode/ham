import { Types } from 'mongoose';

import { TypeEquepment } from 'src/constanse/enums';
import { Technician } from '../users/technician.schema';

export interface IMedia {
  description?: string;
  type?: string;
  path?: string;
  createdAt: Date;
}

export interface IEquepmentList {
  name: string;
  description?: string;
  type?: TypeEquepment;
  orginalfee?: number;
  finallfee?: number;
  media: IMedia[];
  createdAt: Date;
}

export interface IRepairment {
  technecianId: Types.ObjectId | Technician;
  title: string;
  description?: string;
  feeRepairman?: number;
  finalManger?: number;
  media: IMedia[];
  startAt?: Date;
  endAt?: Date;
  createdAt: Date;
}

export interface IRepair {
  equepmentList: IEquepmentList[];
  repairment: IRepairment[];
  createdAt: Date;
}
