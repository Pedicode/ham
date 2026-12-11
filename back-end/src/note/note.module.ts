import { Module } from '@nestjs/common';
import { NoteService } from './note.service';
import { NoteController } from './note.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Note, NoteSchema } from 'src/schemas/note/note.schema';
import { User, UserSchema } from 'src/schemas/users/users.schema';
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
  RequestRepair,
  RequestRepairSchema,
} from 'src/schemas/repair/request_repair.schema';
import {
  technecianSchema,
  Technician,
} from 'src/schemas/users/technician.schema';
import { ConfigModule } from '@nestjs/config';
import { LocalFileModule } from 'src/fileUpload/local-file.module';

@Module({
  controllers: [NoteController],
  providers: [NoteService],
  imports: [
    MongooseModule.forFeature([
      { name: Note.name, schema: NoteSchema },
      {
        name: User.name,
        schema: UserSchema,
      },
      { name: Driver.name, schema: DriverSchema },
      { name: FleetManager.name, schema: FleetManagerSchema },
      { name: Repairmanager.name, schema: RepairmanagerSchema },
      { name: RequestRepair.name, schema: RequestRepairSchema },
      { name: Technician.name, schema: technecianSchema },
    ]),
    ConfigModule,
    LocalFileModule,
  ],
})
export class NoteModule {}
