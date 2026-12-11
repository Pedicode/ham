import { Prop, Schema } from '@nestjs/mongoose';
import { Activiation, TypeEquepment, TypeOfConside } from 'src/constanse/enums';
import { DateTime } from 'luxon';

@Schema()
export class Media {
  @Prop({ type: String, maxlength: 150 })
  description: string;

  @Prop({ type: String })
  type: string;

  @Prop({ type: String })
  path: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

@Schema()
export class EquepmentList {
  @Prop({ type: String, required: true, maxlength: 100 })
  name: string;

  @Prop({ type: String })
  description: string;

  @Prop({ type: String, enum: Object.values(TypeEquepment) })
  type: TypeEquepment;

  @Prop({ type: String })
  orginalfee: string;

  @Prop({ type: String })
  finalfee: string;

  @Prop({ type: [Media] })
  media: Media[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

@Schema()
export class Repairment {
  @Prop({ type: String, required: true, maxlength: 100 })
  title: string;

  @Prop({ type: String })
  description: string;

  @Prop({ type: String })
  feeRepairman: string;

  @Prop({ type: String })
  finalfee: string;

  @Prop({ type: [Media] })
  media: Media[];

  @Prop({ type: String })
  startAt: string;

  @Prop({ type: String })
  endAt: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

@Schema()
export class Considering {
  @Prop({ type: String, required: true, maxlength: 100 })
  title: string;

  @Prop({ type: String })
  description: string;

  @Prop({ type: String })
  feeRepairman: string;

  @Prop({ type: String })
  finalfee: string;

  @Prop({ type: [Media] })
  media: Media[];

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.INITIAL_CONSIDERING,
  })
  typeOfConsider: TypeOfConside;

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.UNKNOWN,
  })
  status: Activiation;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
