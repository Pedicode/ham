import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { User } from './users.schema';
import { Activiation } from 'src/constanse/enums';
import { Technician } from './technician.schema';
import { Employe } from './employe.schema';
import { DateTime } from 'luxon';

@Schema()
class Technecian {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Technician',
    required: true,
    unique: true,
  })
  idt: Technician;

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.UNKNOWN,
  })
  status: Activiation;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
@Schema()
class Employements {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  })
  eid: User;

  @Prop({
    type: String,
    enum: Object.values(Activiation),
    default: Activiation.ACTIVE,
  })
  status: Activiation;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
@Schema()
export class Repairmanager {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uid: User;

  @Prop({ type: String, required: false, maxlength: 10 })
  subunit: string;

  @Prop({ type: String, maxlength: 100, minlength: 5, required: true })
  name: string;

  @Prop({
    type: String,
    maxlength: 100,
    required: true,
    index: {
      sparse: true,
    },
  })
  workshop: string;

  @Prop({ type: String, required: true })
  logo: string;

  @Prop({
    type: String,
    maxlength: 200,
    index: {
      sparse: true,
    },
  })
  description: string;

  @Prop({ type: [Technecian] })
  technecian: Technecian[];

  @Prop({ type: [Employements] })
  employements: Employements[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const RepairmanagerSchema = SchemaFactory.createForClass(Repairmanager);
