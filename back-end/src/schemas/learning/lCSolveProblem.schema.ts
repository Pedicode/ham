import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { DateTime } from 'luxon';

@Schema()
export class LCSolveProblem {
  @Prop({
    type: String,
    required: true,
    maxlength: 150,
  })
  typeproblem: string;
  @Prop({
    type: [String],
    required: true,
  })
  reasonProblem: string[];
  @Prop({
    type: [String],
    required: true,
  })
  waysProblem: string[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const lCSolveProblemSchema =
  SchemaFactory.createForClass(LCSolveProblem);
