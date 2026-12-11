import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Chat, ChatSchema } from 'src/schemas/chat/chat.schema';
import { ConfigModule } from '@nestjs/config';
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
import { LocalFileModule } from 'src/fileUpload/local-file.module';
import { Employe, EmployeSchema } from 'src/schemas/users/employe.schema';
import {
  ChatConatact,
  ChatContactSchema,
} from 'src/schemas/chat/contact.chat.schema';
import { GroupChat, GroupChatSchema } from 'src/schemas/chat/group.chat.schema';

@Module({
  controllers: [ChatController],
  providers: [ChatService],
  imports: [
    MongooseModule.forFeature([
      { name: Chat.name, schema: ChatSchema },
      {
        name: User.name,
        schema: UserSchema,
      },
      { name: Driver.name, schema: DriverSchema },
      { name: FleetManager.name, schema: FleetManagerSchema },
      { name: Repairmanager.name, schema: RepairmanagerSchema },
      { name: RequestRepair.name, schema: RequestRepairSchema },
      { name: Technician.name, schema: technecianSchema },
      { name: Employe.name, schema: EmployeSchema },
      { name: ChatConatact.name, schema: ChatContactSchema },
      { name: GroupChat.name, schema: GroupChatSchema },
    ]),
    ConfigModule,
    LocalFileModule,
  ],
  exports: [],
})
export class ChatModule {}
