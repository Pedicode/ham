import mongoose from 'mongoose';

export interface ICreateDriver {
  uid: mongoose.Types.ObjectId;
  name: string;
  imageprofile: string;
}

export interface ListAcceptItemRepaired {
  idReqpaird: string;
  accept: boolean;
  sescription: string;
}

export interface delivery {
  idr: string;
  nameOther?: string;
  kilometer: string;
  listAcceptItemRepaired: ListAcceptItemRepaired[];
}
