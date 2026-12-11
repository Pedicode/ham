import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { FleetManager } from '../users/fleetmanager.schema';
import { User } from '../users/users.schema';
import { Activiation, BeforAfter } from 'src/constanse/enums';
import { Media } from '../repair/repair.schema';
import { Repairmanager } from '../users/repairmanager.schema';
import { MachineUser } from './user.machine.schema';
import { DateTime } from 'luxon';

@Schema()
export class ReportMachine {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  uid: User;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MachineUser',
    required: true,
  })
  machineID: MachineUser;

  @Prop({ type: String, required: true, maxlength: 9 })
  date: string;

  @Prop({ type: Date, required: true, maxlength: 7 })
  timeStart: string;

  @Prop({ type: Date, required: true, maxlength: 7 })
  timeEnd: string;

  @Prop({ type: Number, required: true })
  kilometer: string;

  @Prop({ type: String, required: true, maxlength: 150 })
  disc: string;

  @Prop({ type: String, required: true, maxlength: 60 })
  director: string;

  @Prop({ type: String, required: true, maxlength: 60 })
  place: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const reportMachineSchema = SchemaFactory.createForClass(ReportMachine);
