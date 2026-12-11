import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/schemas/users/users.schema';
import { CommonService } from 'src/common/common.service';
import { Machine, MachineSchema } from 'src/schemas/admin/machines.shcema';
import { Driver, DriverSchema } from 'src/schemas/users/driver.schema';
import {
  FleetManager,
  FleetManagerSchema,
} from 'src/schemas/users/fleetmanager.schema';
import {
  Repairmanager,
  RepairmanagerSchema,
} from 'src/schemas/users/repairmanager.schema';
import {
  technecianSchema,
  Technician,
} from 'src/schemas/users/technician.schema';
import { UserAccessUser } from 'src/schemas/users/accessuser.schema';
import {
  RequestRepair,
  RequestRepairSchema,
} from 'src/schemas/repair/request_repair.schema';
import { ConfigModule } from '@nestjs/config';
import { LocalFileModule } from 'src/fileUpload/local-file.module';
import { Gas, GasSchema } from 'src/schemas/machine/gas.schema';
import {
  ReportMachine,
  reportMachineSchema,
} from 'src/schemas/machine/report.schema';
import { Employe, EmployeSchema } from 'src/schemas/users/employe.schema';
import {
  Vertification,
  VertificationSchema,
} from 'src/schemas/users/vertify.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Machine.name, schema: MachineSchema },
      { name: Driver.name, schema: DriverSchema },
      { name: FleetManager.name, schema: FleetManagerSchema },
      { name: Repairmanager.name, schema: RepairmanagerSchema },
      { name: Technician.name, schema: technecianSchema },
      { name: RequestRepair.name, schema: RequestRepairSchema },
      { name: Gas.name, schema: GasSchema },
      { name: ReportMachine.name, schema: reportMachineSchema },
      { name: Employe.name, schema: EmployeSchema },
      { name: Vertification.name, schema: VertificationSchema },
    ]),
    ConfigModule,
    LocalFileModule,
  ],
  controllers: [UserController],
  providers: [UserService, CommonService],
})
export class UserModule {
  constructor(private readonly userService: UserService) {}

  async onModuleInit() {
    await this.userService.createDefaultAdmin();
  }
}
