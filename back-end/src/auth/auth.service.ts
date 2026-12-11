import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CommonService } from 'src/common/common.service';
import { Vertification } from 'src/schemas/users/vertify.schema';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { IVertification } from 'src/schemas/users/interface/vertification.i';
import { JwtService } from '@nestjs/jwt';
import { ISingin } from './interface/singin.i';
import { UserState } from 'src/constanse/enums';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Vertification.name)
    private readonly codeModel: Model<Vertification>,
    private readonly commonSrvice: CommonService,
    private configService: ConfigService,
    private jwt: JwtService,
  ) {}

  async signIn(singin: ISingin) {
    const { ip, system, username, password } = singin;

    const user = await this.commonSrvice.getUid(username.toLowerCase());
    if (!user) {
      throw new HttpException(
        {
          message: 'شناسه یا رمز عبور صحیح نمی‌باشد',
          description: 'username is not correct',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    }

    if (user.state !== UserState.ACTIVE)
      throw new HttpException(
        {
          message: 'حساب شما فعال نمی باشد.لطفا با بخش پشتیبانی ارتباط بگیرید',
          description: 'username is not correct',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    const isMatch = await bcrypt.compare(
      password.trim() + this.configService.get('PEPPER_KEY'),
      user.password,
    );

    if (!isMatch) {
      throw new HttpException(
        {
          message: 'شناسه یا رمز عبور صحیح نمی‌باشد',
          description: 'username is not correct',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    }

    const payload = {
      sub: user._id,
      role: user.role,
      roles: user.roles,
      username: user.username,
    };

    const accessToken = await this.jwt.signAsync(payload, {
      secret: this.configService.get('JWT_SECKRET_KEY_LOGIN'),
      expiresIn: this.configService.get('JWT_LOGIN_EXP'),
    });

    const refreshToken = await this.jwt.signAsync(payload, {
      secret: this.configService.get('JWT_SECKRET_KEY_REFRESH'),
      expiresIn: this.configService.get('JWT_REFRESH_EXP'),
    });

    const hashedRefreshToken = await bcrypt.hash(
      refreshToken,
      +this.configService.get('SALT'),
    );

    // پاک‌کردن توکن‌های قبلی این کاربر (اختیاری ولی پیشنهادی)
    await this.codeModel.deleteMany({ uid: user._id });
    const code = Math.floor(1000000 + Math.random() * 9000000).toString();

    // ✅ هش کردن کد
    const hashedCode = await bcrypt.hash(code, +this.configService.get('SALT'));

    const data: IVertification = {
      code: hashedCode, // اگر نیاز نداری، می‌تونی خالی بذاری
      ip,
      isUsed: false,
      refreshToken: hashedRefreshToken,
      system,
      token: '',
      uid: user._id,
    };

    await this.codeModel.create(data);

    return {
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(refreshToken: string) {
    let payload: any;

    try {
      payload = await this.jwt.verifyAsync(refreshToken, {
        secret: this.configService.get('JWT_SECKRET_KEY_REFRESH'),
      });
    } catch (err) {
      throw new UnauthorizedException('توکن معتبر نیست یا منقضی شده');
    }

    const { sub: uid } = payload;

    const tokens = await this.codeModel.find({ uid });

    let match: any | null = null;

    for (const item of tokens) {
      if (!item.refreshToken) continue;
      const isMatch = await bcrypt.compare(refreshToken, item.refreshToken);
      if (isMatch) {
        match = item;
        break;
      }
    }

    if (!match) {
      throw new UnauthorizedException('Refresh token invalid');
    }

    const user = await this.commonSrvice.getUserById(uid);
    if (!user) {
      throw new HttpException(
        {
          message: 'کاربر یافت نشد',
          description: 'username is not correct',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    }

    const newPayload = {
      sub: user._id,
      role: user.role,
      roles: user.roles,
      username: user.username,
    };

    const newAccessToken = await this.jwt.signAsync(newPayload, {
      secret: this.configService.get('JWT_SECKRET_KEY_LOGIN'),
      expiresIn: this.configService.get('JWT_LOGIN_EXP'),
    });

    const newRefreshToken = await this.jwt.signAsync(newPayload, {
      secret: this.configService.get('JWT_SECKRET_KEY_REFRESH'),
      expiresIn: this.configService.get('JWT_REFRESH_EXP'),
    });

    const hashedNewRefreshToken = await bcrypt.hash(
      newRefreshToken,
      +this.configService.get('SALT'),
    );

    // حذف توکن قبلی و ذخیره جدید
    await this.codeModel.deleteMany({ uid: user._id });

    await this.codeModel.create({
      code: '',
      ip: match.ip,
      isUsed: false,
      refreshToken: hashedNewRefreshToken,
      system: match.system,
      token: '',
      uid: user._id,
    });

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  async singout() {}
}
