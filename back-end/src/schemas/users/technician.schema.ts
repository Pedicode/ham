import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { User } from './users.schema';
import { Repairmanager } from './repairmanager.schema';
import { Activiation } from 'src/constanse/enums';
import { DateTime } from 'luxon';

@Schema()
export class Workshop {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Repairmanager',
    unique: true,
  })
  idw: Repairmanager;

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
export class Technician {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uid: User;

  @Prop({ type: String, maxlength: 100, minlength: 3, required: true })
  name: string;

  @Prop({ type: String })
  imageprofile: string;

  @Prop([
    {
      type: Workshop,
    },
  ])
  wirkshos: Workshop[];

  @Prop({
    type: String,
    maxlength: 100,
    index: {
      sparse: true,
    },
    required: false,
  })
  filed: string;

  @Prop({
    type: String,
    maxlength: 200,
    index: {
      sparse: true,
    },
    required: false,
  })
  description: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const technecianSchema = SchemaFactory.createForClass(Technician);
