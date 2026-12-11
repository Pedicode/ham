import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ChatStatuse, ChatTypeFile } from 'src/constanse/enums';

import mongoose from 'mongoose';
import { User } from '../users/users.schema';
import { DateTime } from 'luxon';

@Schema()
export class ChatStatus {
  @Prop({
    type: String,
    enum: Object.values(ChatStatuse),
    required: ChatStatuse,
  })
  status: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  uidRequest: User;

  createdAt: Date;
}

@Schema()
export class ChatContact {
  @Prop({ type: String, required: true })
  contact: string;

  @Prop({
    type: String,
    enum: Object.values(ChatTypeFile),
    required: ChatTypeFile,
  })
  chatType: string;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  sender: User;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  reciver: User;
  @Prop({
    type: String,
    enum: Object.values(ChatStatuse),
    required: ChatStatuse,
    default: ChatStatuse.SENT,
  })
  status: string;
  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
@Schema()
export class Chat {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  sender: User;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  reciver: User;

  @Prop({ type: [ChatStatus] })
  chatStatuse: ChatStatus[];

  @Prop({ type: [ChatContact] })
  chatContact: ChatContact[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const ChatSchema = SchemaFactory.createForClass(Chat);
