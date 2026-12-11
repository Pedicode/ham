import { ChatStatuse, ChatTypeFile } from 'src/constanse/enums';

export interface ChatStatusIntefcae {
  status: ChatStatuse;
  uidRequest: string; // User ID
}

export interface chatContactIntefcae {
  contact: string;
  chatType: ChatTypeFile;
  sender: string; // User ID
  reciver: string; // User ID
}

export interface ChatIntefcae {
  idreciverUser?: string; // User ID
  sender: string; // User ID
  reciver: string; // User ID
  chatStatuse: ChatStatusIntefcae;
  chatContact: chatContactIntefcae;
}

export interface ChatImageSned {
  idreciverUser?: string; // User ID
  sender: string; // User ID
  reciver: string; // User ID
  chatContact: chatContactIntefcae[];
}
export interface ContactUser {
  _id: string;
  name: string;
  imageprofile: string;
  semat: string;
}

export interface ContactItem {
  _id: string;
  cid: ContactUser;
  unseen: number;
}

export interface ChatContactModel {
  _id: string;
  contacts: ContactItem[];
}
export interface IChatContactSend {
  gid: string;
  contact: string | string[];
  chatType: ChatTypeFile;
  sender: string;
}
