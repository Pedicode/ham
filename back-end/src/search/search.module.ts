import { Module } from '@nestjs/common';
import { SearchService } from './search.service';
import { SearchController } from './search.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  Repairmanager,
  RepairmanagerSchema,
} from 'src/schemas/users/repairmanager.schema';
import {
  FleetManager,
  FleetManagerSchema,
} from 'src/schemas/users/fleetmanager.schema';
import { User, UserSchema } from 'src/schemas/users/users.schema';
import { Driver, DriverSchema } from 'src/schemas/users/driver.schema';
import {
  MachineUser,
  MachineUserSchema,
} from 'src/schemas/machine/user.machine.schema';
import {
  ServiceType,
  ServiceTypeSchema,
} from 'src/schemas/admin/service_type.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Repairmanager.name, schema: RepairmanagerSchema },
      { name: FleetManager.name, schema: FleetManagerSchema },
      { name: User.name, schema: UserSchema },
      { name: Driver.name, schema: DriverSchema },
      { name: MachineUser.name, schema: MachineUserSchema },
      {
        name: ServiceType.name,
        schema: ServiceTypeSchema,
      },
    ]),
  ],
  controllers: [SearchController],
  providers: [SearchService],
})
export class SearchModule {}
