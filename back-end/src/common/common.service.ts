import { HttpStatus, Injectable, Req, Res } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { User } from 'src/schemas/users/users.schema';
import { Response as ExpressResponse, Request, Response } from 'express';
import { Model, Types } from 'mongoose';
import { Roles, UserState } from 'src/constanse/enums';
import { Employe } from 'src/schemas/users/employe.schema';

@Injectable()
export class CommonService {
  constructor(
    @InjectModel(User.name) private readonly userModle: Model<User>,
    @InjectModel(Employe.name) private readonly emplyeModel: Model<Employe>,
  ) {}

  async isUsernameValid(username: string) {
    const user = await this.userModle.findOne({ username });
    if (user) {
      return true;
    } else {
      return false;
    }
  }
  async isMobileNotRegister(mobile: string) {
    const user = await this.userModle.findOne({ mobile });
    if (user) {
      return true;
    } else {
      return false;
    }
  }

  async getUid(username: string) {
    const user = await this.userModle.findOne({ username: username });
    return user;
  }
  async getUserById(id: string) {
    return await this.userModle.findOne({ _id: id });
  }
  isMobile(input: string): boolean {
    const mobileRegex = /^09\d{9}$/; // Matches international phone numbers
    return mobileRegex.test(input);
  }

  async verifyInput(input: string): Promise<string> {
    if (this.isMobile(input)) {
      return 'mobile';
    } else {
      return 'username';
    }
  }

  async sendSMS() {}

  async initial(user) {
    switch (user.role) {
      case 'driver':
        return { uri: '/driver/dashboard', role: 'driver' };
      case 'adminhydrofix':
        return { uri: '/superviser/dashboard', role: 'adminhydrofix' };
      case 'fleetmanager':
        return { uri: '/fleetmanager/(tabs)', role: 'fleetmanager' };
      case 'repairmanager':
        return { uri: '/repairmanager/(tabs)', role: 'repairmanager' };
      case 'technecian':
        return { uri: '/technecian/dashboard', role: 'technecian' };
      case 'employe':
        return { uri: '/employe/dashboard', role: 'employe' };
      case 'administrative':
        return { uri: '/administrative/(tabs)', role: 'administrative' };
      default:
        break;
    }

    return 'you do not access to this API';
  }
  async permision(path: string, user: any) {
    let pathClear = '';
    if (path.includes('&') && path.includes('/page')) {
      pathClear = path.split('&')[0].toString();
    }

    if (
      path.includes('/form') ||
      path.includes('/selectbox') ||
      path.includes('/chat') ||
      path.includes('/note') ||
      path.includes('/superviser') ||
      path.includes('/alarm')
    )
      return true;

    const emply = await this.emplyeModel
      .findOne({
        uid: new Types.ObjectId(user.sub),
      })
      .exec();
    const isOk = emply?.accessmenu
      ? emply.accessmenu.some((item) => item.path.includes(pathClear))
      : false;

    return isOk ? isOk : path.includes(user.role);
  }

  // This function is for logging out by clearing the cookies
  logout(@Req() req: Request, @Res() res: Response) {
    res.clearCookie('refreshToken', { httpOnly: true, secure: true });
    res.clearCookie('token', { httpOnly: true, secure: true });

    res.send('Logged out');
  }
}
