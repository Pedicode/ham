import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { FleetManager } from '../users/fleetmanager.schema';
import { User } from '../users/users.schema';
import { Activiation, AllarmStatus, BeforAfter } from 'src/constanse/enums';
import { Repairmanager } from '../users/repairmanager.schema';
import { MachineUser } from './user.machine.schema';
import { DateTime } from 'luxon';

@Schema()
export class Services {
  @Prop({
    type: String,
    required: true,
  })
  service: string;
  @Prop({
    type: String,
    required: true,
  })
  nameGoods: string;
  @Prop({
    type: String,
    required: false,
  })
  fee: string;
  @Prop({
    type: Number,
    default: 0,
  })
  deline: number;
  @Prop({
    type: Number,
  })
  needChange: number;

  @Prop({
    type: String,
    enum: Object.values(AllarmStatus),
  })
  allarmStatus: AllarmStatus;

  @Prop({ type: Date, default: Date.now })
  createdAt: Date;
}
@Schema()
export class Operation {
  @Prop({ type: [Services] })
  Services: Services[];
  @Prop({
    type: Number,
  })
  kilometer: number;
  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.ADDBYTECH,
  })
  status: Activiation;
  @Prop({ type: Date, default: Date.now })
  createdAt: Date;
}

@Schema()
export class ChangeOil {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  uidTech: User;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MachineUser',
    required: true,
  })
  machineID: MachineUser;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FleetManager',
    required: false,
  })
  fleetmanager: FleetManager;
  @Prop([
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Repairmanager',
      required: true,
    },
  ])
  repairManagerId: Repairmanager[];
  @Prop({ type: [Operation] })
  operations: Operation[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const ChangeOilSchema = SchemaFactory.createForClass(ChangeOil);
