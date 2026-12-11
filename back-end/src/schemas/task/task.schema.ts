import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { User } from 'src/schemas/users/users.schema';
import { Employe } from '../users/employe.schema';
import { StatusTask, TypeTask } from 'src/constanse/enums';
import { DateTime } from 'luxon';

@Schema()
export class TaskContent {
  @Prop({ type: String, required: true })
  contact: string;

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

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
@Schema()
export class Task {
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
  creator: User;

  @Prop({
    type: String,
    maxlength: 10,
  })
  date: string;

  @Prop({ type: Date })
  dateen: Date;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  })
  asinguser: User;

  @Prop({ type: String, maxlength: 130, required: true })
  task: string;

  @Prop({
    type: String,
    enum: Object.values(TypeTask),
  })
  typetask: TypeTask;

  @Prop({ type: [TaskContent] })
  taskContent: TaskContent[];

  @Prop({
    type: String,
    enum: Object.values(StatusTask),
    default: StatusTask.OPEN,
  })
  status: StatusTask;
  @Prop({ type: Date, default: Date.now })
  createdAt: Date;
}
export const TaskSchema = SchemaFactory.createForClass(Task);
