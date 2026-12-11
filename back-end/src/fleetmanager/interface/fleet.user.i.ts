import mongoose from 'mongoose';

export interface IFleetUSer {
  uid: mongoose.Schema.Types.ObjectId;
  name: string;
  workshop: string;
  logo: any;
}
