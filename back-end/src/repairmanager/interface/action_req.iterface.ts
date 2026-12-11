import { RepairEnumStatus } from 'src/constanse/enums';

export interface IActionStatus {
  idr: string;
  status: RepairEnumStatus;
}
export interface ISendToAccept {
  idr: string;
  status: RepairEnumStatus;
  date: string;
}
