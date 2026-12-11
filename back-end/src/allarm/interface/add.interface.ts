import { AllarmStatuse, TypeAllarmStatuse } from 'src/constanse/enums';

export interface IAllarm {
  uid?: string; // or `User` if you're populating
  type: TypeAllarmStatuse;
  status?: AllarmStatuse;
  date?: string;
  dateen?: Date;
  time: string;
  message: string;
}
