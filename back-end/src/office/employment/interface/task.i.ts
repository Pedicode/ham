import { StatusTask, TypeTask } from 'src/constanse/enums';

export interface ITask {
  typetask: TypeTask;
  task: string;
  asinguser: string;
  date: string;
  dateen?: string;
}
export interface IEditTask {
  typetask?: TypeTask;
  task?: string;
  action: string;
  date?: string;
  dateen?: string;
  _id: string;
}

export interface IConatcTask {
  contact: string;
  idt: string;
  reciver: string;
}

export interface IStatusTAsk {
  idt: string;
  status: StatusTask;
}

export interface IReportEmploye {
  contact: string;
}

export interface IReaction {
  idr: string;
  ids: string;
  emoji: string;
}
