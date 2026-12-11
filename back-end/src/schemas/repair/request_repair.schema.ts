import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { MachineUser } from '../machine/user.machine.schema';
import { FleetManager } from '../users/fleetmanager.schema';
import { Repairmanager } from '../users/repairmanager.schema';
import { Activiation, RepairEnumStatus, TypeUser } from 'src/constanse/enums';
import { User } from '../users/users.schema';
import { Driver } from '../users/driver.schema';
import { Technician } from '../users/technician.schema';
import { Considering, EquepmentList, Repairment } from './repair.schema';
import { AcceptMachin } from './primery_accept.schema';
import { DateTime } from 'luxon';

@Schema()
class Technecian {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Technician',
    required: true,
  })
  idt: Technician;

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.ACTIVE,
  })
  status: Activiation;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

@Schema()
export class RequestRepairList {
  @Prop({ type: String, required: true, maxlength: 100 })
  name: string;

  @Prop({ type: String, maxlength: 200 })
  description: string;

  @Prop({
    type: String,
    enum: Object.values(TypeUser),
    required: true,
  })
  userRequest: TypeUser;
  //Repairment is startting
  @Prop([Technecian])
  uidTechnician: Technecian[];
  @Prop({ type: [Considering] })
  considering: Considering[];
  @Prop({ type: [EquepmentList] })
  equepmentList: EquepmentList[];
  @Prop({ type: [Repairment] })
  repairment: Repairment[];
  //end

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.ACTIVE,
  })
  status: Activiation;

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.INITIAL_CONSIDERING,
  })
  statusReapirmanager: Activiation;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
@Schema()
export class RequestRepairStatus {
  @Prop({
    type: String,
    enum: Object.values(RepairEnumStatus),
    required: RepairEnumStatus,
  })
  status: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uidRequest: User;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

@Schema()
export class AcceptItemRepaired {
  @Prop({ type: String })
  idReqpaird: string;
  @Prop({ type: Boolean })
  accept: boolean; //delivery to driver accepteable
  @Prop({ type: String })
  sescription: string;
  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
@Schema()
export class Delivery {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Driver',
    required: false,
  })
  userId: Driver;

  @Prop({ type: String })
  nameOther: string;

  @Prop({ type: String })
  kilometer: string;

  @Prop({ type: [AcceptItemRepaired] })
  listAcceptItemRepaired: AcceptItemRepaired[]; //delivery to driver accepteable

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

@Schema()
export class DateAction {
  @Prop({ type: String, maxlength: 20 })
  finishedAt: string;
  @Prop({ type: String, maxlength: 20 })
  acceptanceAt: string;
  @Prop({ type: String, maxlength: 20 })
  sendToRepairAt: string;
}

@Schema()
export class RequestRepair {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MachineUser',
    required: true,
  })
  machineID: MachineUser;

  @Prop({ type: String })
  kilometer: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FleetManager',
    required: false,
  })
  fleetId: FleetManager;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Driver',
    required: false,
  })
  driverId: Driver;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uidRequest: User;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Repairmanager',
    required: false,
  })
  repairManagerId: Repairmanager;

  @Prop({ type: [RequestRepairList] })
  requestRepairList: RequestRepairList[];

  @Prop({ type: [RequestRepairStatus] })
  status: RequestRepairStatus[];

  @Prop({ type: Delivery })
  delivery: Delivery; // تحویل به مشتری

  @Prop({ type: AcceptMachin })
  acceptMachin: AcceptMachin;

  @Prop({ type: DateAction })
  dateAction: DateAction;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const RequestRepairSchema = SchemaFactory.createForClass(RequestRepair);
