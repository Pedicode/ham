export interface IMachine {
  _id?: string;
  model: string;
  image?: string;
  description: string;
  type: string;
  typeMachein: string;
}

export interface Connection {
  _id: string;
  uid: {
    username: string;
    role: string;
  };
  ip: string;
  host: string;
  origin: string;
  userAgent: string;
  connectedAt: string; // ISO date string, can convert to Date if needed
  disconnectedAt: string | null;
  __v: number;
}

export interface IUserAmar {
  technecian: number;
  adminhydrofix: number;
  fleetmanager: number;
  repairmanager: number;
  driver: number;
}
