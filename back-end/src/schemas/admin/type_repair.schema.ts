import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { User } from '../users/users.schema';
import { DateTime } from 'luxon';

@Schema()
export class SubjectRepair {
  @Prop({ type: String, required: true, maxlength: 100 })
  name: string;

  @Prop({ type: String, maxlength: 100 })
  description: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

@Schema()
export class TypeRepair {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uidAdd: User;

  @Prop({ type: String, required: true, maxlength: 100 })
  name: string;

  @Prop({ type: [SubjectRepair] })
  subType: SubjectRepair[];

  @Prop({ type: Date, default: Date.now, required: true })
  updateAt: Date;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const TypeRepairSchema = SchemaFactory.createForClass(TypeRepair);
