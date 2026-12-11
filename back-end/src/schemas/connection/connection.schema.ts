import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { User } from '../users/users.schema';

@Schema({ timestamps: true, autoIndex: true })
export class ConnectionSoket extends Document {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  })
  uid: User;

  @Prop()
  ip: string;
  @Prop()
  clientId: string;

  @Prop()
  host: string;

  @Prop()
  origin: string;

  @Prop()
  userAgent: string;

  @Prop()
  token: string;

  @Prop()
  connectedAt: Date;

  @Prop()
  disconnectedAt?: Date;
}

export const ConnectionSoketSchema =
  SchemaFactory.createForClass(ConnectionSoket);
