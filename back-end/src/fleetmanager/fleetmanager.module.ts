import { Module } from '@nestjs/common';
import { FleetmanagerService } from './fleetmanager.service';
import { FleetmanagerController } from './fleetmanager.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  FleetManager,
  FleetManagerSchema,
} from 'src/schemas/users/fleetmanager.schema';
import {
  MachineUser,
  MachineUserSchema,
} from 'src/schemas/machine/user.machine.schema';
import {
  RequestRepair,
  RequestRepairSchema,
} from 'src/schemas/repair/request_repair.schema';
import { Driver, DriverSchema } from 'src/schemas/users/driver.schema';
import { CarWash, CarWashSchema } from 'src/schemas/machine/car_wash.shcema';
import {
  ChangeOil,
  ChangeOilSchema,
} from 'src/schemas/machine/change_oil.schema';
import { User, UserSchema } from 'src/schemas/users/users.schema';
import { Gas, GasSchema } from 'src/schemas/machine/gas.schema';
import {
  ReportMachine,
  reportMachineSchema,
} from 'src/schemas/machine/report.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: FleetManager.name, schema: FleetManagerSchema },
      { name: MachineUser.name, schema: MachineUserSchema },
      { name: RequestRepair.name, schema: RequestRepairSchema },
      { name: MachineUser.name, schema: MachineUserSchema },
      { name: Driver.name, schema: DriverSchema },
      { name: CarWash.name, schema: CarWashSchema },
      { name: ChangeOil.name, schema: ChangeOilSchema },
      { name: User.name, schema: UserSchema },
      { name: Gas.name, schema: GasSchema },
      { name: ReportMachine.name, schema: reportMachineSchema },
    ]),
  ],
  controllers: [FleetmanagerController],
  providers: [FleetmanagerService],
})
export class FleetmanagerModule {}
