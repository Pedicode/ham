import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { User } from '../users/users.schema';
import { DateTime } from 'luxon';

@Schema()
export class Machine {
  @Prop({ type: String, maxlength: 40, required: true })
  typeMachein: string;
  @Prop({ type: String, maxlength: 40, required: true })
  type: string;
  @Prop({ type: String, maxlength: 100, required: true })
  description: string;
  @Prop({ type: String, maxlength: 40, required: true })
  model: string;

  @Prop({ type: String, required: true })
  image: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uidAdd: User;
  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;

  @Prop({ type: Date, default: Date.now, required: true })
  updateAt: Date;
}

export const MachineSchema = SchemaFactory.createForClass(Machine);
