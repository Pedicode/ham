import { IMedia } from 'src/repair/interface/repair.interface';
import { Media } from 'src/schemas/repair/repair.schema';

export interface ISubGroup {
  name: string;
  typeMachine: string[];
  createdAt?: Date;
}

export interface IChekList {
  idr?: string;
  repairManagerId: string;
  title: string;
  sugroup: ISubGroup[];
  createdAt?: Date;
  metamedia?: string;
}

export interface ResultOfAccept {
  status: string;
  title: string;
  description?: string;
}
export interface IAcceptForm {
  type: string;
  result: ResultOfAccept[];
  media?: Media[];
}
