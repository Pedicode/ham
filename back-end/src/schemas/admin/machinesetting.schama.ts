import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { DateTime } from 'luxon';

@Schema()
export class MachineSetting {
  @Prop({ type: [String], required: true })
  vehicleModel: string[];
  @Prop({ type: [String], required: true })
  deviceType: string[];
  @Prop({ type: [String], required: true })
  vehicleType: string[];
  @Prop({ type: [String], required: true })
  technicalInfo: string[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const MachineSettingSchema =
  SchemaFactory.createForClass(MachineSetting);
