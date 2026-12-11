import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { AllarmStatuse, TypeAllarmStatuse } from 'src/constanse/enums';
import { DateTime } from 'luxon';

import mongoose from 'mongoose';
import { User } from '../users/users.schema';

@Schema()
export class Allarm {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  uid: User;

  @Prop({
    type: String,
    enum: Object.values(TypeAllarmStatuse),
    required: TypeAllarmStatuse,
  })
  type: string;

  @Prop({
    type: String,
    enum: Object.values(AllarmStatuse),
    required: AllarmStatuse,
    default: AllarmStatuse.PENDING,
  })
  status: string;

  @Prop({ date: { type: String } })
  date: string;

  @Prop({ type: Date })
  dateen: Date;

  @Prop({ date: { type: String } })
  time: string;

  @Prop({ type: String, required: true })
  message: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const AllarmSchema = SchemaFactory.createForClass(Allarm);
