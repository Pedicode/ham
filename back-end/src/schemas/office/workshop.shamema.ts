import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import mongoose from 'mongoose';
import { User } from '../users/users.schema';
import { DateTime } from 'luxon';

@Schema()
export class WorkShop {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  uid: User;
  @Prop({
    type: String,
    required: true,
    maxlength: 30,
  })
  type: string;
  @Prop({
    type: String,
    required: true,
    maxlength: 200,
  })
  name: string;

  @Prop({
    type: String,
    required: true,
    maxlength: 50,
  })
  city: string;

  @Prop({
    type: String,
    required: true,
    maxlength: 150,
  })
  address: string;

  @Prop({
    type: String,
    required: true,
    unique: true,
    maxlength: 10,
  })
  code: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const WorkShopSchema = SchemaFactory.createForClass(WorkShop);
