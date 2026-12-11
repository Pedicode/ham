import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Roles, UserState } from 'src/constanse/enums';
import { UserAccessUser } from './accessuser.schema';
import * as bcrypt from 'bcrypt';
import { DateTime } from 'luxon';

@Schema()
export class User {
  @Prop({ type: String, unique: true, maxlength: 30, minlength: 3 })
  username: string;
  @Prop({ type: String, required: true })
  password: string;

  @Prop({ type: String, required: true, maxlength: 11, minlength: 11 })
  mobile: string;

  @Prop({ type: String, required: true, enum: Object.values(Roles) })
  role: string;

  @Prop({ type: [String], required: true, enum: Object.values(Roles) })
  roles: string[];

  @Prop({
    type: String,
    enum: Object.values(UserState),
    default: UserState.PENDING,
    required: true,
  })
  state: UserState;
  @Prop({ type: [UserAccessUser] })
  accessUsers: UserAccessUser[];

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.pre('save', async function (next) {
  const user = this as any;
  if (!user.isModified('password')) return next();

  const pepper = process.env.PEPPER_KEY;
  if (!pepper) {
    return next(new Error('PEPPER_KEY is not set in environment variables'));
  }

  try {
    user.password = await bcrypt.hash(user.password.trim() + pepper, 10);
    next();
  } catch (err) {
    next(err);
  }
});
