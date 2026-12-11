import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { Repairmanager } from '../users/repairmanager.schema';
import { DateTime } from 'luxon';

@Schema()
export class TestItem {
  @Prop({
    type: String,
    required: true,
    maxlength: 100,
  })
  name: string;
  @Prop({
    type: [String],
    required: true,
  })
  typeMachine: string[];
  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

@Schema()
export class VisitForm {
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
  title: string;

  @Prop({
    type: [TestItem],
  })
  sugroup: TestItem[];
  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const visitFormSchema = SchemaFactory.createForClass(VisitForm);
