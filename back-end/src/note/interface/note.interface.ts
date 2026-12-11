import { ChatStatuse, ChatTypeFile } from 'src/constanse/enums';

export interface noteContactIntefcae {
  contact: string;
  noteType: ChatTypeFile;
  machineID?: string;
}

export interface NoteIntefcae {
  uid: string; // User ID
  noteContact: noteContactIntefcae;
  machineID?: string; // User ID
}

export interface NoteImageSned {
  uid: string; // User ID
  noteContact: noteContactIntefcae[];
  machineID?: string;
}
