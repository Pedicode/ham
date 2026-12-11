import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import dbConfig from './config/dbConfig';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { DriverModule } from './driver/driver.module';
import { FleetmanagerModule } from './fleetmanager/fleetmanager.module';
import { RepairmanagerModule } from './repairmanager/repairmanager.module';
import { UserModule } from './user/user.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ThrottlerModule } from '@nestjs/throttler';
import { CommonModule } from './common/common.module';
import { Reflector } from '@nestjs/core';
import { AdminModule } from './admin/admin.module';
import { RepairModule } from './repair/repair.module';
import { SearchModule } from './search/search.module';
import { TechnecianModule } from './technecian/technecian.module';

import { NotificationModule } from './notification/notification.module';
import { ChatModule } from './chat/chat.module';
import { NoteModule } from './note/note.module';
import { ScheduletaskModule } from './scheduletask/scheduletask.module';
import { ScheduleModule } from '@nestjs/schedule';
import { AllarmModule } from './allarm/allarm.module';
import { LocalFileModule } from './fileUpload/local-file.module';
import { NotificationGateway } from './notification/notification.gateway';
import { EmploymentModule } from './office/employment/employment.module';
import { LogModule } from './log/log.module';
import { AnnouncModule } from './office/announc/announc.module';
import { SettingModule } from './office/setting/setting.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      expandVariables: true,
      load: [dbConfig],
    }),

    DatabaseModule,
    AdminModule,
    UserModule,
    LocalFileModule,
    AuthModule,
    DriverModule,
    FleetmanagerModule,
    RepairmanagerModule,
    EventEmitterModule.forRoot(),
    ThrottlerModule.forRoot([
      {
        name: 'short',
        ttl: 1000,
        limit: 3,
      },
      {
        name: 'medium',
        ttl: 10000,
        limit: 20,
      },
      {
        name: 'long',
        ttl: 60000,
        limit: 100,
      },
    ]),
    CommonModule,
    RepairModule,
    SearchModule,
    TechnecianModule,
    NotificationGateway,
    NotificationModule,
    ChatModule,
    NoteModule,
    ScheduleModule.forRoot(),
    ScheduletaskModule,
    AllarmModule,
    EmploymentModule,
    LogModule,
    AnnouncModule,
    SettingModule,
  ],

  providers: [AppService, Reflector],
})
export class AppModule {}
