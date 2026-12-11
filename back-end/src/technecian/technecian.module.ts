import { Module } from '@nestjs/common';
import { TechnecianService } from './technecian.service';
import { TechnecianController } from './technecian.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  technecianSchema,
  Technician,
} from 'src/schemas/users/technician.schema';
import {
  Repairmanager,
  RepairmanagerSchema,
} from 'src/schemas/users/repairmanager.schema';
import {
  RequestRepair,
  RequestRepairSchema,
} from 'src/schemas/repair/request_repair.schema';
import { User, UserSchema } from 'src/schemas/users/users.schema';
import { CarWash, CarWashSchema } from 'src/schemas/machine/car_wash.shcema';
import {
  MachineUser,
  MachineUserSchema,
} from 'src/schemas/machine/user.machine.schema';
import {
  ChangeOil,
  ChangeOilSchema,
} from 'src/schemas/machine/change_oil.schema';
import { LocalFileModule } from 'src/fileUpload/local-file.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Technician.name, schema: technecianSchema },
      { name: Repairmanager.name, schema: RepairmanagerSchema },
      { name: RequestRepair.name, schema: RequestRepairSchema },
      { name: User.name, schema: UserSchema },
      { name: CarWash.name, schema: CarWashSchema },
      { name: MachineUser.name, schema: MachineUserSchema },
      { name: ChangeOil.name, schema: ChangeOilSchema },
    ]),
    LocalFileModule,
  ],
  controllers: [TechnecianController],
  providers: [TechnecianService],
})
export class TechnecianModule {}
