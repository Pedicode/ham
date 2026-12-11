import { Module } from '@nestjs/common';
import { EmploymentService } from './employment.service';
import { EmploymentController } from './employment.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  technecianSchema,
  Technician,
} from 'src/schemas/users/technician.schema';
import { Employe, EmployeSchema } from 'src/schemas/users/employe.schema';
import { Task, TaskSchema } from 'src/schemas/task/task.schema';
import { User, UserSchema } from 'src/schemas/users/users.schema';
import {
  ReportEmplye,
  ReportEmplyeSchema,
} from 'src/schemas/task/report.schema';
import {
  Repairmanager,
  RepairmanagerSchema,
} from 'src/schemas/users/repairmanager.schema';
import {
  ChatConatact,
  ChatContactSchema,
} from 'src/schemas/chat/contact.chat.schema';
import { WorkShop, WorkShopSchema } from 'src/schemas/office/workshop.shamema';
import {
  ConnectionSoket,
  ConnectionSoketSchema,
} from 'src/schemas/connection/connection.schema';
import { Advance, AdvanceSchema } from 'src/schemas/office/advance.schema';
import { FormSetting, FormSettingSchema } from 'src/schemas/system/form.schema';

@Module({
  controllers: [EmploymentController],
  providers: [EmploymentService],
  imports: [
    MongooseModule.forFeature([
      { name: Employe.name, schema: EmployeSchema },
      { name: Task.name, schema: TaskSchema },
      { name: User.name, schema: UserSchema },
      { name: ReportEmplye.name, schema: ReportEmplyeSchema },
      { name: ChatConatact.name, schema: ChatContactSchema },
      { name: WorkShop.name, schema: WorkShopSchema },
      { name: ConnectionSoket.name, schema: ConnectionSoketSchema },
      { name: Advance.name, schema: AdvanceSchema },
      { name: FormSetting.name, schema: FormSettingSchema },
    ]),
  ],
})
export class EmploymentModule {}
