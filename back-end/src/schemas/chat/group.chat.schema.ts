import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ChatStatuse, ChatTypeFile } from 'src/constanse/enums';

import mongoose from 'mongoose';
import { User } from '../users/users.schema';
import { DateTime } from 'luxon';

@Schema()
export class Seen {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false,
  })
  reciver: User;

  @Prop({
    type: String,
    enum: Object.values(ChatStatuse),
    required: ChatStatuse,
    default: ChatStatuse.SENT,
  })
  status: string;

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

  @Prop({ type: [Seen] })
  seen: Seen[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

@Schema()
export class GroupChat {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  creator: User;

  @Prop({
    type: String,
    required: true,
  })
  name: string;

  @Prop({
    type: String,
    required: false,
  })
  imageprofile: string;
  @Prop([
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  ])
  members: User[];
  @Prop({ type: [ChatContact] })
  chatContact: ChatContact[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const GroupChatSchema = SchemaFactory.createForClass(GroupChat);
