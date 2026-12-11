import { Module } from '@nestjs/common';
import { AnnouncService } from './announc.service';
import { AnnouncController } from './announc.controller';
import { User, UserSchema } from 'src/schemas/users/users.schema';
import { WorkShop, WorkShopSchema } from 'src/schemas/office/workshop.shamema';
import { Employe, EmployeSchema } from 'src/schemas/users/employe.schema';
import { Announce, AnnounceSchema } from 'src/schemas/office/anounced.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { LocalFileModule } from 'src/fileUpload/local-file.module';
import { NotificationModule } from 'src/notification/notification.module';

@Module({
  controllers: [AnnouncController],
  providers: [AnnouncService],
  imports: [
    MongooseModule.forFeature([
      { name: Employe.name, schema: EmployeSchema },
      { name: User.name, schema: UserSchema },
      { name: Announce.name, schema: AnnounceSchema },
      { name: WorkShop.name, schema: WorkShopSchema },
    ]),
    LocalFileModule,
    NotificationModule,
  ],
})
export class AnnouncModule {}
