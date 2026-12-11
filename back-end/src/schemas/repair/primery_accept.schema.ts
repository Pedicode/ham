import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { DateTime } from 'luxon';

import {
  Activiation,
  StatusOfConside,
  TypeOfConside,
} from 'src/constanse/enums';
import { Media } from './repair.schema';

@Schema()
export class Result {
  @Prop({
    type: String,
    enum: Object.values(TypeOfConside),
    required: true,
  })
  type: TypeOfConside;
  @Prop({
    type: String,
    enum: Object.values(StatusOfConside),
    required: true,
  })
  status: StatusOfConside;

  @Prop({
    type: String,
    required: true,
    maxlength: 150,
  })
  title: string;

  @Prop({
    type: String,
    maxlength: 200,
  })
  description: String;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

@Schema()
export class AcceptMachin {
  @Prop({
    type: [Result],
  })
  result: Result[];

  @Prop({ type: [Media] })
  media: Media[];

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.UNKNOWN,
    required: true,
  })
  statusFirs: Activiation;

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.UNKNOWN,
    required: true,
  })
  statuslast: Activiation;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
