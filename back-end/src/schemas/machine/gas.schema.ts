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
export class Gas {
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

  @Prop({ type: String, required: true, maxlength: 60 })
  namegasstation: string;

  @Prop({ type: String, required: true, maxlength: 10 })
  date: string;

  @Prop({ type: String, required: true, maxlength: 20 })
  time: string;

  @Prop({ type: Number, required: true })
  kilometer: string;

  @Prop({ type: Number, required: true })
  gasamount: string;

  @Prop({ type: String, required: false, maxlength: 150 })
  disc: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const GasSchema = SchemaFactory.createForClass(Gas);
