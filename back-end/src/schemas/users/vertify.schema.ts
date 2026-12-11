import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { User } from './users.schema';
import { DateTime } from 'luxon';

@Schema()
export class Vertification extends Document {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uid: string;

  @Prop({ type: String, required: true })
  code: string;

  @Prop({ type: String, maxlength: 16, required: true })
  ip: string;

  @Prop({ type: String })
  token: string;

  @Prop({ type: String })
  refreshToken: string;

  @Prop({ type: Boolean, default: false }) // Optional: Track if the code has been used
  isUsed: boolean;

  @Prop({ type: String, required: true })
  system: string;

  @Prop({ type: Boolean, default: false }) // Optional: Track if the code has been used
  singout: boolean;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const VertificationSchema = SchemaFactory.createForClass(Vertification);
