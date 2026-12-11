import { Module } from '@nestjs/common';
import { RepairmanagerService } from './repairmanager.service';
import { RepairmanagerController } from './repairmanager.controller';
import { MongooseModule, Schema } from '@nestjs/mongoose';
import {
  Repairmanager,
  RepairmanagerSchema,
} from 'src/schemas/users/repairmanager.schema';
import {
  MachineUser,
  MachineUserSchema,
} from 'src/schemas/machine/user.machine.schema';
import {
  RequestRepair,
  RequestRepairSchema,
} from 'src/schemas/repair/request_repair.schema';
import {
  technecianSchema,
  Technician,
} from 'src/schemas/users/technician.schema';
import { Customer, customerSchema } from 'src/schemas/cutormer/customer.schema';
import {
  ChekList,
  chekListSchema,
} from 'src/schemas/repair/accept_form.schema';
import {
  MachinType,
  machinTypeSchema,
} from 'src/schemas/repair/MachinType.schema';
import {
  VisitForm,
  visitFormSchema,
} from 'src/schemas/repair/visit_form.schema';
import { CarWash, CarWashSchema } from 'src/schemas/machine/car_wash.shcema';
import {
  ChangeOil,
  ChangeOilSchema,
} from 'src/schemas/machine/change_oil.schema';
import { Driver, DriverSchema } from 'src/schemas/users/driver.schema';
import { LocalFileModule } from 'src/fileUpload/local-file.module';
import { User, UserSchema } from 'src/schemas/users/users.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Repairmanager.name, schema: RepairmanagerSchema },
      { name: MachineUser.name, schema: MachineUserSchema },
      { name: RequestRepair.name, schema: RequestRepairSchema },
      { name: Technician.name, schema: technecianSchema },
      { name: Customer.name, schema: customerSchema },
      { name: ChekList.name, schema: chekListSchema },
      { name: MachinType.name, schema: machinTypeSchema },
      { name: VisitForm.name, schema: visitFormSchema },
      { name: MachineUser.name, schema: MachineUserSchema },
      { name: CarWash.name, schema: CarWashSchema },
      { name: ChangeOil.name, schema: ChangeOilSchema },
      { name: Driver.name, schema: DriverSchema },
      { name: User.name, schema: UserSchema },
    ]),
    LocalFileModule,
  ],
  controllers: [RepairmanagerController],
  providers: [RepairmanagerService],
})
export class RepairmanagerModule {}
