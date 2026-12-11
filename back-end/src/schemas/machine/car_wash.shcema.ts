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
export class Operation {
  @Prop({
    type: String,
    enum: Object.values(BeforAfter),
    required: true,
  })
  befor: BeforAfter;
  @Prop({ type: [Media], required: true })
  beformedia: Media[];
  @Prop({
    type: String,
    enum: Object.values(BeforAfter),
    required: false,
  })
  after: BeforAfter;
  @Prop({ type: [Media], required: false })
  aftermedia: Media[];
  @Prop({ type: Date, required: false })
  afterDate: Date;
  @Prop({ type: String })
  duration: string;
  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.DOING,
  })
  status: Activiation;
  @Prop({ type: Date, default: Date.now })
  createdAt: Date;
}

@Schema()
export class CarWash {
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

export const CarWashSchema = SchemaFactory.createForClass(CarWash);
