import { forwardRef, Module } from '@nestjs/common';
import { CommonService } from './common.service';
import { CommonController } from './common.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/schemas/users/users.schema';
import { Machine, MachineSchema } from 'src/schemas/admin/machines.shcema';
import {
  TypeRepair,
  TypeRepairSchema,
} from 'src/schemas/admin/type_repair.schema';
import {
  MachineUser,
  MachineUserSchema,
} from 'src/schemas/machine/user.machine.schema';
import {
  FleetManager,
  FleetManagerSchema,
} from 'src/schemas/users/fleetmanager.schema';
import { Employe, EmployeSchema } from 'src/schemas/users/employe.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Employe.name, schema: EmployeSchema },
    ]),
  ],
  controllers: [CommonController],
  providers: [CommonService],
  exports: [CommonService],
})
export class CommonModule {}
