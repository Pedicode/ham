// log.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Log extends Document {
  @Prop()
  userId: string;

  @Prop()
  osType: string;

  @Prop()
  ip: string;

  @Prop()
  message: string;
}

export const LogSchema = SchemaFactory.createForClass(Log);
