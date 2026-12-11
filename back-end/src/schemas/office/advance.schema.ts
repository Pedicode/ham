import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import mongoose from 'mongoose';
import { User } from '../users/users.schema';
import { DateTime } from 'luxon';
import { AdvanceEnum } from 'src/constanse/enums';
import { Employe } from '../users/employe.schema';

@Schema()
export class Signiture {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employe',
    required: true,
  })
  eid: Employe;

  @Prop({
    type: Number,
  })
  amount: number;

  @Prop({
    type: String,
  })
  reason: string;

  @Prop({
    type: String,
    enum: Object.values(AdvanceEnum),
    default: AdvanceEnum.PENDING,
    required: true,
  })
  status: AdvanceEnum;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
@Schema()
export class Advance {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  uid: User;

  @Prop({
    type: Number,
    required: true,
  })
  amount: number;

  @Prop({
    type: String,
    required: true,
  })
  reason: string;
  @Prop({ type: [Signiture] })
  signiture: Signiture[];
  @Prop({
    type: String,
    enum: Object.values(AdvanceEnum),
    default: AdvanceEnum.PENDING,
    required: true,
  })
  status: AdvanceEnum;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const AdvanceSchema = SchemaFactory.createForClass(Advance);
