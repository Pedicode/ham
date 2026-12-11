import mongoose from 'mongoose';

export interface IVertification {
  uid: mongoose.Types.ObjectId;
  code: string;
  ip: string;
  token: string;
  refreshToken: string;
  isUsed: boolean;
  system: string;
}
