import { Module } from '@nestjs/common';
import { AllarmService } from './allarm.service';
import { AllarmController } from './allarm.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Allarm, AllarmSchema } from 'src/schemas/alarm/alarm.schema';
import { User, UserSchema } from 'src/schemas/users/users.schema';

@Module({
  controllers: [AllarmController],
  providers: [AllarmService],
  imports: [
    MongooseModule.forFeature([
      { name: Allarm.name, schema: AllarmSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
})
export class AllarmModule {}
