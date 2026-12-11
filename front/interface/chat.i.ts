import { Activiation } from "./repair_item.interface";

export interface IFildeContact {
  _id: string;
  uid: string;
  name: string;
  workshop?: string;
  imageprofile?: string;
  logo?: string;
  role?: string;
  state?: string;
  createdAt?: string;
  mobile?: string;
  username?: string;
}
export enum ChatStatuse {
  SENT = "sent",
  SEEN = "seen",
  SENDING = "sending",
  RECIVE = "recive",
  READ = "read",
  WRITING = "writing"
}
export interface IConatcCaht {
  dirvers: IFildeContact[];
  fleeters: IFildeContact[];
  repairment: IFildeContact[];
  technecian?: IFildeContact[];
}

export interface ITabContact {
  id: Activiation;
  name: string;
  flag: string;
}

export interface ChatStatusIntefcae {
  status: ChatStatuse;
  uidRequest: string; // User ID
  createdAt?: string;
}

export interface chatContactIntefcae {
  contact: string;
  chatType: ChatTypeFile;
  sender: string; // User ID
  reciver: string; // User ID
  createdAt?: string;
  status?: ChatStatuse;
}

export enum ChatTypeFile {
  TEXT = "text",
  IMAGE = "image",
  VIDEO = "video",
  VOICE = "voice",
  PDF = "pdf"
}
export interface ChatIntefcae {
  sender: string; // User ID
  idreciverUser: string; // User ID
  reciver: string; // User ID
  chatStatuse: ChatStatusIntefcae;
  chatContact: chatContactIntefcae;
}

export interface ChatReciver {
  sender: string; // User ID
  reciver: string; // User ID
  chatStatuse: ChatStatusIntefcae[];
  chatContact: chatContactIntefcae[];
}
