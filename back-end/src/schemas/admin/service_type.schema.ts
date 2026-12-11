import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { DateTime } from 'luxon';

@Schema()
export class ServiceType {
  @Prop({ type: String, required: true, maxlength: 100 })
  name: string;

  @Prop({ type: Number, default: 0 })
  duration: number;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const ServiceTypeSchema = SchemaFactory.createForClass(ServiceType);
