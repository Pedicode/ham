import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { Repairmanager } from '../users/repairmanager.schema';
import { DateTime } from 'luxon';

@Schema()
export class MachinType {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Repairmanager',
    required: false,
  })
  repairManagerId: Repairmanager;
  @Prop({
    type: String,
    required: true,
    maxlength: 100,
  })
  name: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const machinTypeSchema = SchemaFactory.createForClass(MachinType);
