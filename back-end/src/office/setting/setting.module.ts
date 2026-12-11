import { Module } from '@nestjs/common';
import { SettingService } from './setting.service';
import { SettingController } from './setting.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Employe, EmployeSchema } from 'src/schemas/users/employe.schema';
import { User, UserSchema } from 'src/schemas/users/users.schema';
import { WorkShop, WorkShopSchema } from 'src/schemas/office/workshop.shamema';
import { Advance, AdvanceSchema } from 'src/schemas/office/advance.schema';
import { FormSetting, FormSettingSchema } from 'src/schemas/system/form.schema';

@Module({
  controllers: [SettingController],
  providers: [SettingService],
  imports: [
    MongooseModule.forFeature([
      { name: Employe.name, schema: EmployeSchema },
      { name: User.name, schema: UserSchema },
      { name: WorkShop.name, schema: WorkShopSchema },
      { name: Advance.name, schema: AdvanceSchema },
      { name: FormSetting.name, schema: FormSettingSchema },
    ]),
  ],
})
export class SettingModule {}
