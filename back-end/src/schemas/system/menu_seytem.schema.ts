import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { DateTime } from 'luxon';

@Schema()
export class MenuSystem {
  @Prop({ type: String, required: true, maxlength: 100 })
  role: string;

  @Prop({ type: String })
  menuname: string;

  @Prop({ type: String })
  type: string;

  @Prop({ type: String })
  menusys: string;

  @Prop({ default: () => DateTime.now().setZone('Asia/Tehran').toJSDate() })
  createdAt: Date;
}

export const MenuSystemSchema = SchemaFactory.createForClass(MenuSystem);
