import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { Activiation } from 'src/constanse/enums';
import { User } from 'src/schemas/users/users.schema';
import { Workshop } from './technician.schema';
import { DateTime } from 'luxon';

@Schema()
export class AccessMenu {
  @Prop({ type: String, maxlength: 100, minlength: 1, required: true })
  name: string;
  @Prop({ type: String })
  path: string;
}

@Schema()
export class Employe {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uid: User;

  @Prop([
    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  ])
  staff: User[];

  @Prop({ type: String, maxlength: 100, minlength: 1, required: true })
  name: string;

  @Prop({ type: String })
  imageprofile: string;
  @Prop([
    { type: mongoose.Schema.Types.ObjectId, ref: 'Workshop', required: false },
  ])
  wid: Workshop[];

  @Prop({ type: String, maxlength: 100, required: true })
  semat: string;

  @Prop({ type: [AccessMenu] })
  accessmenu: AccessMenu[];

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.ACTIVE,
  })
  status: Activiation;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const EmployeSchema = SchemaFactory.createForClass(Employe);
