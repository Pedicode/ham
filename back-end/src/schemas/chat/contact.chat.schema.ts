import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ChatStatuse, ChatTypeFile } from 'src/constanse/enums';

import mongoose from 'mongoose';
import { User } from '../users/users.schema';
import { Employe } from '../users/employe.schema';
import { DateTime } from 'luxon';

@Schema()
export class Conatct {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  cid: User;

  @Prop({
    type: Number,
    default: 0,
  })
  unseen: number;
}
@Schema()
export class ChatConatact {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  uid: User;

  @Prop({ type: [Conatct] })
  contacts: Conatct[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const ChatContactSchema = SchemaFactory.createForClass(ChatConatact);
