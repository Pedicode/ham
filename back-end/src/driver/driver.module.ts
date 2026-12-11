import { Module } from '@nestjs/common';
import { DriverService } from './driver.service';
import { DriverController } from './driver.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Driver, DriverSchema } from 'src/schemas/users/driver.schema';

import {
  MachineUser,
  MachineUserSchema,
} from 'src/schemas/machine/user.machine.schema';
import {
  TypeRepair,
  TypeRepairSchema,
} from 'src/schemas/admin/type_repair.schema';
import {
  RequestRepair,
  RequestRepairSchema,
} from 'src/schemas/repair/request_repair.schema';
import {
  FleetManager,
  FleetManagerSchema,
} from 'src/schemas/users/fleetmanager.schema';
import { CarWash, CarWashSchema } from 'src/schemas/machine/car_wash.shcema';
import {
  ChangeOil,
  ChangeOilSchema,
} from 'src/schemas/machine/change_oil.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Driver.name, schema: DriverSchema },
      { name: MachineUser.name, schema: MachineUserSchema },
      { name: TypeRepair.name, schema: TypeRepairSchema },
      { name: RequestRepair.name, schema: RequestRepairSchema },
      { name: FleetManager.name, schema: FleetManagerSchema },
      { name: CarWash.name, schema: CarWashSchema },
      { name: ChangeOil.name, schema: ChangeOilSchema },
    ]),
  ],
  controllers: [DriverController],
  providers: [DriverService],
})
export class DriverModule {}
