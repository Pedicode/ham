import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Subscription extends Document {
  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  endpoint: string;

  @Prop({ required: true, type: Object })
  keys: {
    p256dh: string;
    auth: string;
  };
}

export const SubscriptionSchema = SchemaFactory.createForClass(Subscription);
