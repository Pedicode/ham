import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { DateTime } from 'luxon';

@Schema()
export class LCKeep {
  @Prop({
    type: String,
    required: true,
    maxlength: 100,
  })
  typeService: string;
  @Prop({
    type: [String],
    required: true,
    maxlength: 200,
  })
  howDoneService: string[];
  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const lCKeepSchema = SchemaFactory.createForClass(LCKeep);
