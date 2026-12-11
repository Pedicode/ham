import { IMedia } from 'src/repair/interface/repair.interface';

export interface ICarwash {
  media: IMedia[]; // Array of media items
  metamedia?: string;
  pelack: string;
  repairManagerId: string;
}
export interface IUpadateCarwash {
  media: IMedia[]; // Array of media items
  _id: string;
  metamedia?: string;
  idOperation: string;
  startTime: string;
}
