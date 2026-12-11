import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  Vertification,
  VertificationSchema,
} from 'src/schemas/users/vertify.schema';
import { CommonService } from 'src/common/common.service';
import { User, UserSchema } from 'src/schemas/users/users.schema';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { Employe, EmployeSchema } from 'src/schemas/users/employe.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Vertification.name,
        schema: VertificationSchema,
      },
      { name: User.name, schema: UserSchema },
      { name: Employe.name, schema: EmployeSchema },
    ]),
    ConfigModule,
    JwtModule.register({
      global: true,
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, CommonService],
})
export class AuthModule {}
