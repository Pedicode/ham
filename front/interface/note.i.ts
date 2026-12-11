export interface noteContactIntefcae {
  contact: string;
  noteType: ChatTypeFile;
  machineID: string; // User ID// User ID
  createdAt?: string;
}
export enum ChatTypeFile {
  TEXT = "text",
  IMAGE = "image",
  VIDEO = "video",
  VOICE = "voice",
  PDF = "pdf"
}
export interface NoteIntefcae {
  uid: string; // User ID
  machineID?: string; // User ID
  noteContact: noteContactIntefcae;
}

export interface NoteReciver {
  uid: string; // User ID
  _id?: string;
  noteContact: noteContactIntefcae[];
}
