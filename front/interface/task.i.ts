export interface TaskContactIntefcae {
  contact: string;
  sender: string; // User ID
  reciver: string; // User ID
  createdAt?: string;
}

export interface IContactAsk {
  _id: string;
  taskContent: TaskContactIntefcae[];
}
