import { Module } from '@nestjs/common';
import { RepairService } from './repair.service';
import { RepairController } from './repair.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  RequestRepair,
  RequestRepairSchema,
} from 'src/schemas/repair/request_repair.schema';
import {
  TypeRepair,
  TypeRepairSchema,
} from 'src/schemas/admin/type_repair.schema';
import { NotificationGateway } from 'src/notification/notification.gateway';
import { Driver, DriverSchema } from 'src/schemas/users/driver.schema';
import { LCKeep, lCKeepSchema } from 'src/schemas/learning/LCKeeper.schema';
import {
  LCSolveProblem,
  lCSolveProblemSchema,
} from 'src/schemas/learning/lCSolveProblem.schema';
import {
  MachineUser,
  MachineUserSchema,
} from 'src/schemas/machine/user.machine.schema';
import {
  FleetManager,
  FleetManagerSchema,
} from 'src/schemas/users/fleetmanager.schema';
import { CarWash, CarWashSchema } from 'src/schemas/machine/car_wash.shcema';
import {
  ChangeOil,
  ChangeOilSchema,
} from 'src/schemas/machine/change_oil.schema';
import { LocalFileModule } from 'src/fileUpload/local-file.module';
import { User, UserSchema } from 'src/schemas/users/users.schema';
import {
  Repairmanager,
  RepairmanagerSchema,
} from 'src/schemas/users/repairmanager.schema';
import { NotificationModule } from 'src/notification/notification.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: RequestRepair.name, schema: RequestRepairSchema },
      { name: TypeRepair.name, schema: TypeRepairSchema },
      { name: Driver.name, schema: DriverSchema },
      { name: MachineUser.name, schema: MachineUserSchema },
      { name: FleetManager.name, schema: FleetManagerSchema },
      { name: User.name, schema: UserSchema },
      { name: Repairmanager.name, schema: RepairmanagerSchema },

      {
        name: LCKeep.name,
        schema: lCKeepSchema,
      },
      {
        name: LCSolveProblem.name,
        schema: lCSolveProblemSchema,
      },
      { name: CarWash.name, schema: CarWashSchema },
      { name: ChangeOil.name, schema: ChangeOilSchema },
    ]),
    LocalFileModule,
    NotificationModule,
  ],
  controllers: [RepairController],
  providers: [RepairService, NotificationGateway],
})
export class RepairModule {}
