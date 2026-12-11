import { forwardRef, Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';

import { MongooseModule } from '@nestjs/mongoose';
import { Machine, MachineSchema } from 'src/schemas/admin/machines.shcema';
import { User, UserSchema } from 'src/schemas/users/users.schema';
import {
  TypeRepair,
  TypeRepairSchema,
} from 'src/schemas/admin/type_repair.schema';
import { LCKeep, lCKeepSchema } from 'src/schemas/learning/LCKeeper.schema';
import {
  LCSolveProblem,
  lCSolveProblemSchema,
} from 'src/schemas/learning/lCSolveProblem.schema';
import {
  ServiceType,
  ServiceTypeSchema,
} from 'src/schemas/admin/service_type.schema';
import { LocalFileModule } from 'src/fileUpload/local-file.module';
import {
  ConnectionSoket,
  ConnectionSoketSchema,
} from 'src/schemas/connection/connection.schema';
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
import { Employe, EmployeSchema } from 'src/schemas/users/employe.schema';
import { WorkShop, WorkShopSchema } from 'src/schemas/office/workshop.shamema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      {
        name: Machine.name,
        schema: MachineSchema,
      },
      {
        name: TypeRepair.name,
        schema: TypeRepairSchema,
      },
      {
        name: LCKeep.name,
        schema: lCKeepSchema,
      },
      {
        name: LCSolveProblem.name,
        schema: lCSolveProblemSchema,
      },
      {
        name: ServiceType.name,
        schema: ServiceTypeSchema,
      },
      {
        name: ConnectionSoket.name,
        schema: ConnectionSoketSchema,
      },
      {
        name: User.name,
        schema: UserSchema,
      },
      {
        name: Driver.name,
        schema: DriverSchema,
      },
      {
        name: FleetManager.name,
        schema: FleetManagerSchema,
      },
      {
        name: Repairmanager.name,
        schema: RepairmanagerSchema,
      },
      {
        name: Technician.name,
        schema: technecianSchema,
      },
      {
        name: Employe.name,
        schema: EmployeSchema,
      },
      {
        name: Employe.name,
        schema: EmployeSchema,
      },
      {
        name: WorkShop.name,
        schema: WorkShopSchema,
      },
    ]),
    LocalFileModule,
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
