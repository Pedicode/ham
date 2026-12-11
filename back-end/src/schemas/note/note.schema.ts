import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ChatStatuse, ChatTypeFile } from 'src/constanse/enums';

import mongoose from 'mongoose';
import { User } from '../users/users.schema';
import { DateTime } from 'luxon';

@Schema()
export class NoteContact {
  @Prop({
    type: String,

    required: false,
  })
  machineID: string;

  @Prop({ type: String, required: true })
  contact: string;

  @Prop({
    type: String,
    enum: Object.values(ChatTypeFile),
    required: ChatTypeFile,
  })
  noteType: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
@Schema()
export class Note {
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  uid: User;
  @Prop({ type: [NoteContact] })
  noteContact: NoteContact[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const NoteSchema = SchemaFactory.createForClass(Note);
