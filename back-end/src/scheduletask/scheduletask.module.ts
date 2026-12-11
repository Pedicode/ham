import { Module } from '@nestjs/common';
import { ScheduletaskService } from './scheduletask.service';
import { ScheduletaskController } from './scheduletask.controller';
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
import { Employe, EmployeSchema } from 'src/schemas/users/employe.schema';
import { Task, TaskSchema } from 'src/schemas/task/task.schema';
import { Allarm, AllarmSchema } from 'src/schemas/alarm/alarm.schema';

@Module({
  controllers: [ScheduletaskController],
  providers: [ScheduletaskService],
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
      { name: Employe.name, schema: EmployeSchema },
      { name: Task.name, schema: TaskSchema },
      { name: Allarm.name, schema: AllarmSchema },
    ]),
  ],
})
export class ScheduletaskModule {}
