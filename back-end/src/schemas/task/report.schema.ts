import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { User } from 'src/schemas/users/users.schema';
import { DateTime } from 'luxon';

@Schema()
export class ReportContent {
  @Prop({ type: String, required: true })
  contact: string;

  @Prop({ type: String, required: true })
  emoji: string;

  @Prop({ type: String, required: true })
  comment: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
@Schema()
export class ReportEmplye {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  creator: User;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  asinguser: User;

  @Prop({ type: [ReportContent] })
  reportContent: ReportContent[];

  @Prop({ type: Date, default: Date.now })
  createdAt: Date;
}
export const ReportEmplyeSchema = SchemaFactory.createForClass(ReportEmplye);
