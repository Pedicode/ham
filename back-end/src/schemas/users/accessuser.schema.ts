import { Prop, Schema } from '@nestjs/mongoose';
import { UserState } from 'src/constanse/enums';
import { DateTime } from 'luxon';

@Schema()
export class UserAccessUser {
  @Prop({ type: String, required: true, maxlength: 11, minlength: 11 })
  mobile: string;

  @Prop({ type: [String], required: true })
  accessmenu: string[];

  @Prop({
    type: String,
    enum: Object.values(UserState),
    default: UserState.ACTIVE,
    required: true,
  })
  state: UserState;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}
