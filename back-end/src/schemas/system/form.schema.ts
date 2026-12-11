import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { DateTime } from 'luxon';
import mongoose from 'mongoose';
import { WorkShop } from '../office/workshop.shamema';
import { Employe } from '../users/employe.schema';

@Schema()
export class SignitureForm {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employe',
    required: true,
  })
  uid: Employe;

  @Prop({ type: Number, required: true })
  periority: number;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
@Schema()
export class FormSetting {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'WorkShop',
    required: true,
  })
  wid: WorkShop;
  @Prop({ type: String, required: true, maxlength: 100 })
  formname: string;

  @Prop({ type: [SignitureForm] })
  signitureForm: SignitureForm[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const FormSettingSchema = SchemaFactory.createForClass(FormSetting);
