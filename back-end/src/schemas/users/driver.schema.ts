import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { User } from './users.schema';
import { DateTime } from 'luxon';

@Schema()
export class Driver {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uid: User;

  @Prop({ type: String, maxlength: 100, minlength: 5, required: true })
  name: string;

  @Prop({ type: String })
  imageprofile: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const DriverSchema = SchemaFactory.createForClass(Driver);
