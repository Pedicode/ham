import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { MachineUser } from '../machine/user.machine.schema';
import { Driver } from './driver.schema';
import { User } from './users.schema';
import { Activiation } from 'src/constanse/enums';
import { DateTime } from 'luxon';

@Schema()
export class FleetManager {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uid: User;

  @Prop({ type: String, maxlength: 100, minlength: 5, required: true })
  name: string;

  @Prop({ type: String, required: false, maxlength: 30 })
  centrUsername: string;

  @Prop({ type: String, required: true, maxlength: 150, index: 'text' })
  workshop: string;

  @Prop({ type: String, required: true })
  logo: string;

  @Prop({
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'MachineUser' }],
  })
  machines: MachineUser[];

  @Prop({
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Driver' }],
  })
  drivers: Driver[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.ACTIVE,
  })
  status: Activiation;
}

export const FleetManagerSchema = SchemaFactory.createForClass(FleetManager);
