import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { Repairmanager } from '../users/repairmanager.schema';
import { Driver } from '../users/driver.schema';
import { FleetManager } from '../users/fleetmanager.schema';
import { DateTime } from 'luxon';

@Schema()
export class Customer {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Driver',
    required: false,
  })
  idDriver: Driver;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FleetManager',
    required: false,
  })
  idFleet: FleetManager;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Repairmanager',
    required: false,
  })
  repairManagerId: Repairmanager;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const customerSchema = SchemaFactory.createForClass(Customer);
