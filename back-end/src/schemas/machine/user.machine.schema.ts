import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { FleetManager } from '../users/fleetmanager.schema';
import { Machine } from '../admin/machines.shcema';
import { User } from '../users/users.schema';
import { Activiation } from 'src/constanse/enums';
import { DateTime } from 'luxon';

@Schema()
export class DiversId {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uid: User;

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.ACTIVE,
  })
  status: Activiation;
  @Prop({ type: Date, default: Date.now })
  createdAt: Date;
}

@Schema()
export class Kilometer {
  @Prop({ type: Number, default: 0 })
  kilometer: number;

  @Prop({ type: Date, default: Date.now })
  createdAt: Date;

  @Prop({ type: Date, default: Date.now })
  updateAt: Date;
}

@Schema()
export class MachineUser {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Machine',
    required: true,
  })
  machineID: Machine;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  uidCreate: User;

  @Prop({ type: Array<String>, required: true })
  pelack: Array<string>;

  @Prop({ type: String, required: true, unique: true })
  pelacksys: string;

  @Prop({ type: String, maxlength: 120 })
  description: string;

  @Prop({ type: [DiversId] })
  driverId: DiversId[];

  @Prop({ type: Kilometer })
  kilometers: Kilometer;

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.UNKNOWN,
  })
  status: Activiation;

  @Prop({ type: Boolean, required: true })
  owner: boolean;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FleetManager',
    required: false,
  })
  fleetmanager: FleetManager;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;

  @Prop({ type: Date, default: Date.now, required: true })
  updateAt: Date;
}

export const MachineUserSchema = SchemaFactory.createForClass(MachineUser);
