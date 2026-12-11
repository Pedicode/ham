import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import mongoose from 'mongoose';
import { User } from '../users/users.schema';
import { DateTime } from 'luxon';
import { UserState } from 'src/constanse/enums';
import { WorkShop } from './workshop.shamema';

@Schema()
export class Announce {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  uid: User;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'workshops',
    required: true,
  })
  idwork: WorkShop;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  reciverId: User;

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
  Title: string;

  @Prop({
    type: String,
    required: true,
  })
  description: string;
  @Prop({
    type: String,
    required: true,
  })
  image: string;

  @Prop({
    type: String,
    enum: Object.values(UserState),
    default: UserState.PENDING,
    required: true,
  })
  state: UserState;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const AnnounceSchema = SchemaFactory.createForClass(Announce);
