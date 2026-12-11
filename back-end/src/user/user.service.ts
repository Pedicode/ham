import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User } from 'src/schemas/users/users.schema';
import {
  IUserAccessUser,
  IUserCreate,
  IUserUpdateProfileDto,
  IUserUSenameDto,
  IUserUSenameDtoDriver,
} from './interface/user_create.i';
import * as bcrypt from 'bcrypt';
import { CommonService } from 'src/common/common.service';
import { Machine } from 'src/schemas/admin/machines.shcema';
import { Driver } from 'src/schemas/users/driver.schema';
import { FleetManager } from 'src/schemas/users/fleetmanager.schema';
import { Repairmanager } from 'src/schemas/users/repairmanager.schema';
import { Technician } from 'src/schemas/users/technician.schema';
import { Roles, UserState } from 'src/constanse/enums';
import { RequestRepair } from 'src/schemas/repair/request_repair.schema';
import { ConfigService } from '@nestjs/config';

import { Gas } from 'src/schemas/machine/gas.schema';
import { IGas } from './interface/gas.i';

import { ReportMachine } from 'src/schemas/machine/report.schema';
import { IReportMachine } from './interface/report-machine.interface';
import { Employe } from 'src/schemas/users/employe.schema';
import { IAutoSingin } from 'src/auth/interface/singin.i';
import { JwtService } from '@nestjs/jwt';
import { Vertification } from 'src/schemas/users/vertify.schema';
import { IVertification } from 'src/schemas/users/interface/vertification.i';
import { Type } from 'class-transformer';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly userModle: Model<User>,
    @InjectModel(Machine.name) private readonly machineModel: Model<Machine>,
    @InjectModel(Driver.name) private readonly driverModle: Model<Driver>,
    @InjectModel(FleetManager.name)
    private readonly fleetModle: Model<FleetManager>,
    @InjectModel(Repairmanager.name)
    private readonly repairModle: Model<Repairmanager>,
    @InjectModel(Technician.name)
    private readonly technecianModle: Model<Technician>,
    @InjectModel(RequestRepair.name)
    private readonly requestRepairModel: Model<RequestRepair>,
    @InjectModel(Gas.name)
    private readonly gasModle: Model<Gas>,
    @InjectModel(ReportMachine.name)
    private readonly reportMachinModle: Model<ReportMachine>,
    private eventEmitter: EventEmitter2,
    private readonly commonService: CommonService,
    private configService: ConfigService,
    @InjectModel(Employe.name)
    private readonly employeModel: Model<Employe>,
    @InjectModel(Vertification.name)
    private readonly codeModel: Model<Vertification>,
    private jwt: JwtService,
  ) {}

  async createDefaultAdmin() {
    const existing = await this.userModle.findOne({ username: 'admin' });
    if (existing) return;
    const adminUser = new this.userModle({
      username: 'admin',
      password: this.configService.get('ADMIN_PASS'),
      mobile: this.configService.get('ADMIN_MOBILE'),
      role: Roles.ADMIN,
      state: UserState.ACTIVE,
      accessUsers: [],
      createdAt: new Date(),
    });
    await adminUser.save();
  }

  async crateUser(userDto: IUserCreate) {
    userDto = { ...userDto, username: userDto.username.toLowerCase() };
    if (userDto.centrUsername || userDto.creatorId) {
      userDto.state = UserState.ACTIVE;
    }
    const isMobileNotRegister = await this.commonService.isMobileNotRegister(
      userDto.mobile,
    );
    if (isMobileNotRegister)
      throw new HttpException(
        {
          message: 'این شماره همراه قبلا ثبت نام کرده است.',
          description: 'Custom description here',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },

        HttpStatus.NOT_ACCEPTABLE,
      );
    const existing = await this.commonService.isUsernameValid(userDto.username);
    if (existing)
      throw new HttpException(
        {
          message: 'این شناسه ثبت نمی شود .شناسه ای دیگری امتحان کنید.',
          description: 'Custom description here',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },

        HttpStatus.NOT_ACCEPTABLE,
      );

    userDto.username = userDto.username.toLowerCase();
    const user = await this.userModle.create(userDto);
    user.save();
    let sendUserData: any;
    let result: any;
    switch (userDto.role) {
      case 'driver':
        sendUserData = {
          uid: user._id,
          name: userDto.name,
          imageprofile: userDto.imageprofile,
          centrUsername: userDto.creatorId || '',
        };

        result = this.eventEmitter.emit('user.driver.created', sendUserData);
        return result;
      case 'fleetmanager':
        sendUserData = {
          uid: user._id,
          name: userDto.name,
          logo: userDto.imageprofile,
          workshop: userDto.name_job,
          centrUsername: userDto.centrUsername || '',
        };
        result = this.eventEmitter.emit(
          'user.fleetmanager.created',
          sendUserData,
        );
        return result;
      case 'repairmanager':
        sendUserData = {
          uid: user._id,
          name: userDto.name,
          logo: userDto.imageprofile,
          workshop: userDto.name_job,
        };
        result = this.eventEmitter.emit(
          'user.repairmanager.created',
          sendUserData,
        );
        return result;
      case 'technecian':
        sendUserData = {
          uid: user._id,
          name: userDto.name,
          imageprofile: userDto.imageprofile,
          filed: userDto.filed,
          description: userDto.filed,
          centrUsername: userDto.centrUsername || '',
        };
        result = this.eventEmitter.emit(
          'user.technecian.created',
          sendUserData,
        );
        return result;
      case 'adminhydrofix':
        result = this.eventEmitter.emit('user.admin.created', sendUserData);
        return result;
      default:
        return 'you can not create any user';
    }
  }

  async getAllMachineList() {
    return await this.machineModel
      .find()
      .select('-uidAdd -createdAt -updateAt');
  }

  async profile(user: any) {
    let result: any;
    switch (user.role) {
      case 'driver':
        result = await this.driverModle
          .findOne({ uid: user.sub })
          .select(' -uid -createdAt')
          .populate({ path: 'uid', select: '_id username mobile role' })
          .exec();

        break;
      case 'adminhydrofix':
        result = {
          _id: user.sub,
          uid: {
            _id: user.sub,
            username: user.username,
            mobile: '',
            role: user.role,
          },
          name: 'ادمین سیستم',
          imageprofile: 'admin',
        };
        break;
      case 'fleetmanager':
        result = await this.fleetModle
          .findOne({ uid: user.sub })
          .select(' -uid -createdAt  -machines -drivers')
          .populate({ path: 'uid', select: '_id username mobile role' })
          .exec();
        break;
      case 'repairmanager':
        result = await this.repairModle
          .findOne({ uid: user.sub })
          .select(' -uid -createdAt -repairmans -technecian')
          .populate({ path: 'uid', select: '_id username mobile role' })
          .exec();
        break;
      case 'technecian':
        result = await this.technecianModle
          .findOne({ uid: user.sub })
          .select(' -uid -createdAt -repairmans')
          .populate({ path: 'uid', select: '_id username mobile role' })
          .exec();
        break;
      case 'employe':
        result = await this.employeModel
          .findOne({ uid: user.sub })
          .select(' -uid -createdAt -repairmans')
          .populate({ path: 'uid', select: '_id username mobile role' })
          .exec();
        break;
      case Roles.ADMINISTRATIVE:
        result = await this.employeModel
          .findOne({ uid: user.sub })
          .select(' -uid -createdAt -repairmans')
          .populate({ path: 'uid', select: '_id username mobile role' })
          .exec();
        break;
      default:
        break;
    }
    if (!result)
      throw new HttpException(
        {
          message: 'شما مجوز دسترسی به این سرویس را ندارید',
          description: 'You do not have permission to access this service',
          statusCode: HttpStatus.FORBIDDEN,
        },
        HttpStatus.FORBIDDEN,
      );

    return result;
  }

  async updateProfile(item: IUserUpdateProfileDto, user: any) {
    let result: any;
    const updateFields: any = {};

    if (item.username) {
      const existing = await this.commonService.isUsernameValid(item.username);
      if (existing)
        throw new HttpException(
          {
            message: 'این شناسه ثبت نمی شود .شناسه ای دیگری امتحان کنید.',
            description: 'Custom description here',
            statusCode: HttpStatus.NOT_ACCEPTABLE,
          },

          HttpStatus.NOT_ACCEPTABLE,
        );
      item.username = item.username.toLowerCase();
      const udpateUser = await this.userModle.updateOne(
        {
          _id: new Types.ObjectId(user.sub),
        },
        {
          $set: { username: item.username },
        },
      );
    }

    switch (user.role) {
      case 'driver':
        if (item.name) {
          updateFields.name = item.name;
        }

        if (item.image) {
          updateFields.imageprofile = item.image;
        }

        result = await this.driverModle.updateOne(
          { uid: new Types.ObjectId(user.sub) },
          { $set: updateFields },
        );
        break;
      case 'employe':
        if (item.name) {
          updateFields.name = item.name;
        }

        if (item.image) {
          updateFields.imageprofile = item.image;
        }
        result = await this.employeModel.updateOne(
          { uid: new Types.ObjectId(user.sub) },
          { $set: updateFields },
        );
        break;
      case 'repairmanager':
        if (item.workshop) {
          updateFields.workshop = item.workshop;
        }

        if (item.image) {
          updateFields.logo = item.image;
        }
        if (item.name) {
          updateFields.name = item.name;
        }
        result = await this.repairModle.updateOne(
          { uid: new Types.ObjectId(user.sub) },
          { $set: updateFields },
        );
        break;
      case 'fleetmanager':
        if (item.workshop) {
          updateFields.workshop = item.workshop;
        }
        if (item.image) {
          updateFields.logo = item.image;
        }

        if (item.name) {
          updateFields.name = item.name;
        }
        if (item.centrUsername) {
          updateFields.centrUsername = item.centrUsername;
        }
        result = await this.fleetModle.updateOne(
          { uid: new Types.ObjectId(user.sub) },
          { $set: updateFields },
        );
        break;
      case 'technecian':
        if (item.workshop) {
          updateFields.workshop = item.workshop;
        }

        if (item.image) {
          updateFields.logo = item.image;
        }
        if (item.name) {
          updateFields.name = item.name;
        }
        result = await this.technecianModle.updateOne(
          { uid: new Types.ObjectId(user.sub) },
          { $set: updateFields },
        );
        break;
      default:
        if ((user.role = Roles.ADMINISTRATIVE)) {
          if (item.name) {
            updateFields.name = item.name;
          }

          if (item.image) {
            updateFields.imageprofile = item.image;
          }
          result = await this.employeModel.updateOne(
            { uid: new Types.ObjectId(user.sub) },
            { $set: updateFields },
          );
        }
        break;
    }

    return result;
  }

  async updateUsenameProfile(item: IUserUSenameDto, user: any) {
    const existing = await this.commonService.isUsernameValid(item.username);
    if (existing)
      throw new HttpException(
        {
          message: 'این شناسه ثبت نمی شود .شناسه ای دیگری امتحان کنید.',
          description: 'Custom description here',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },

        HttpStatus.NOT_ACCEPTABLE,
      );

    const updateResult = await this.userModle.updateOne(
      {
        _id: new Types.ObjectId(user.sub),
      },
      {
        $set: {
          username: item.username,
        },
      },
    );
    const employ = await this.employeModel.updateOne(
      {
        uid: new Types.ObjectId(user.sub),
      },
      {
        $set: {
          imageprofile: item.image,
        },
      },
    );
    return employ;
  }

  async updateDriverProfile(item: IUserUSenameDtoDriver) {
    const updateUserData: Record<string, any> = {};
    if (item.username) updateUserData.username = item.username;
    if (item.mobile) updateUserData.mobile = item.mobile;

    if (Object.keys(updateUserData).length > 0) {
      await this.userModle.updateOne(
        { _id: new Types.ObjectId(item.id) },
        { $set: updateUserData },
      );
    }

    const updateDriverData: Record<string, any> = {};
    if (item.image) updateDriverData.imageprofile = item.image;
    if (item.name) updateDriverData.name = item.name;

    if (Object.keys(updateDriverData).length > 0) {
      await this.driverModle.updateOne(
        { uid: new Types.ObjectId(item.id) },
        { $set: updateDriverData },
      );
    }
    return { success: true };
  }
  async createAccessUser(item: IUserAccessUser, user: any) {
    if (!item || typeof item !== 'object' || !item.mobile) {
      throw new Error('Invalid item object');
    }
    const isExist = await this.userModle.findOne({
      mobile: item.mobile.toString(),
    });
    if (isExist) {
      throw new HttpException(
        {
          message: 'این شماره همراه قبلا ثبت نام کرده است.',
          description: 'Custom description here',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    }
    const isExistAccess = await this.userModle.findOne({
      'accessUsers.mobile': item.mobile.toString(),
    });
    if (isExistAccess) {
      throw new HttpException(
        {
          message: 'این شماره همراه قبلا ثبت نام کرده است.',
          description: 'Custom description here',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    }

    const accessUser = await this.userModle.updateOne(
      {
        _id: new Types.ObjectId(user.sub),
      },
      {
        $push: {
          accessUsers: {
            name: item.name,
            mobile: item.mobile,
          },
        },
      },
    );
    return accessUser;
  }

  async getAccessUserList(user: any) {
    const result = await this.userModle
      .findOne({ _id: new Types.ObjectId(user.sub) })
      .select('accessUsers')
      .exec();
    return result;
  }

  async deleteAccessUser(id: string, status: boolean, user: any) {
    const accessUser = await this.userModle.updateOne(
      {
        _id: new Types.ObjectId(user.sub),
        'accessUsers._id': new Types.ObjectId(id),
      },
      {
        $set: {
          'accessUsers.$.state': status ? UserState.INACTIVE : UserState.ACTIVE,
        },
      },
    );
    return accessUser;
  }
  async fee(idr: string) {
    const feeEquempment = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idr),
        },
      },
      {
        $unwind: {
          path: '$requestRepairList',
          preserveNullAndEmptyArrays: true, // حفظ آرایه‌های خالی یا مقادیر null
        },
      },
      {
        $unwind: {
          path: '$requestRepairList.equepmentList',
          preserveNullAndEmptyArrays: true, // حفظ آرایه‌های خالی یا مقادیر null
        },
      },
      {
        $group: {
          _id: null, // جمع کلی بدون گروه‌بندی
          totalFinalFeeEqepment: {
            $sum: {
              $toDouble: '$requestRepairList.equepmentList.finalfee', // تبدیل رشته به عدد و جمع زدن
            },
          },
        },
      },
    ]);

    const feeRepairing = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idr),
        },
      },
      {
        $unwind: {
          path: '$requestRepairList',
          preserveNullAndEmptyArrays: true, // Preserve empty arrays or null values
        },
      },
      {
        $unwind: {
          path: '$requestRepairList.repairment',
          preserveNullAndEmptyArrays: true, // Preserve empty arrays or null values
        },
      },
      {
        $group: {
          _id: null, // No grouping, calculate totals for the entire collection
          totalFinalRepairing: {
            $sum: {
              $convert: {
                input: '$requestRepairList.repairment.finalfee',
                to: 'double',
                onError: 0, // Default to 0 if the value cannot be converted
                onNull: 0, // Default to 0 if the value is null
              },
            },
          },
        },
      },
    ]);

    return {
      feeEquempment: feeEquempment[0].totalFinalFeeEqepment || 0,
      feeRepairing: feeRepairing[0].totalFinalRepairing || 0,
    };
  }

  async changePassword(
    item: { previouPassword: string; password: string },
    user: any,
  ) {
    const userData = await this.userModle.findOne({
      _id: new Types.ObjectId(user.sub),
    });
    if (!userData) {
      throw new HttpException(
        {
          message: 'کاربر یافت نشد',
          description: 'User not found',
          statusCode: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    const pepper = this.configService.get('PEPPER_KEY') || '';
    const isMatch = await bcrypt.compare(
      item.previouPassword.trim() + pepper,
      userData.password,
    );
    if (!isMatch) {
      throw new HttpException(
        {
          message: 'رمز عبور قبلی نادرست است',
          description: 'Previous password is incorrect',
          statusCode: HttpStatus.UNAUTHORIZED,
        },
        HttpStatus.UNAUTHORIZED,
      );
    }

    // const hashedPassword = await bcrypt.hash(item.password.trim() + pepper, 10);
    // if (!hashedPassword) {
    //   throw new HttpException(
    //     {
    //       message: 'خطا در رمزنگاری رمز عبور',
    //       description: 'Error encrypting password',
    //       statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    //     },
    //     HttpStatus.INTERNAL_SERVER_ERROR,
    //   );
    // }
    userData.password = item.password.trim();
    await userData.save();
    return { message: 'رمز عبور با موفقیت تغییر کرد' };
  }

  async disconnectWebsocket(user: any) {
    const data = {
      uid: user.sub,
      disconnectedAt: new Date(),
    };
    this.eventEmitter.emit('admin.websoketet.updateLastConnection', data);
  }
  async addGas(items: IGas, user: any) {
    const data = {
      ...items,
      uid: user.sub,
    };
    const gas = await this.gasModle.create(data);
    return gas;
  }

  async listGas(idm: string, user: any) {
    let gas: any[] = await this.gasModle
      .find({ machineID: new Types.ObjectId(idm) })
      .populate({
        path: 'machineID',
        select: 'pelack driverId',
      })
      .sort({ createdAt: -1 })
      .select('-uid')
      .lean();

    for (const element of gas) {
      let drivers: any[] = [];

      for (const driverItem of element.machineID?.driverId || []) {
        const driver = await this.driverModle
          .findOne({
            uid: new Types.ObjectId(driverItem.uid),
          })
          .lean();

        if (driver) {
          drivers.push({
            name: driver.name,
            imageprofile: driver.imageprofile,
          });
        }
      }

      // اضافه کردن لیست راننده‌ها
      element.drivers = drivers;

      // حذف فیلد driverId از machineID
      if (element.machineID?.driverId) {
        delete element.machineID.driverId;
      }
    }

    return gas;
  }

  async addReportMachine(items: IReportMachine, user: any) {
    const report = this.reportMachinModle
      .create(items)
      .then((report) => {
        this.eventEmitter.emit('user.reportMachine.created', {
          uid: user.sub,
          report,
        });
        return report;
      })
      .catch((error) => {
        throw new HttpException(
          {
            message: 'خطا در ایجاد گزارش ماشین',
            description: error.message,
            statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
          },
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      });

    return report;
  }

  async listReport(idm: string, user: any) {
    let gas: any[] = await this.reportMachinModle
      .find({ machineID: new Types.ObjectId(idm) })
      .populate({
        path: 'machineID',
        select: 'pelack driverId',
      })
      .sort({ createdAt: -1 })
      .select('-uid')
      .lean();

    for (const element of gas) {
      let drivers: any[] = [];

      for (const driverItem of element.machineID?.driverId || []) {
        const driver = await this.driverModle
          .findOne({
            uid: new Types.ObjectId(driverItem.uid),
          })
          .lean();

        if (driver) {
          drivers.push({
            name: driver.name,
            imageprofile: driver.imageprofile,
          });
        }
      }

      // اضافه کردن لیست راننده‌ها
      element.drivers = drivers;

      // حذف فیلد driverId از machineID
      if (element.machineID?.driverId) {
        delete element.machineID.driverId;
      }
    }

    return gas;
  }

  async checkOtherUser(user: any) {
    const finduser = await this.userModle.findOne({
      _id: new Types.ObjectId(user.sub),
    });

    const users = await this.userModle
      .find({
        mobile: finduser.mobile,
        state: UserState.ACTIVE,
        _id: { $ne: finduser._id }, // اینجا اصلاح شده
      })
      .select('_id username role');
    return users;
  }

  async autologin(item: IAutoSingin, user: any) {
    const { ip, system, uid } = item;
    const finduser = await this.userModle.findOne({
      _id: new Types.ObjectId(user.sub),
    });
    if (!finduser) {
      throw new HttpException(
        {
          message: 'کاربر یافت نشد',
          description: 'User not found',
          statusCode: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    }
    const findotheruser = await this.userModle.findOne({
      _id: new Types.ObjectId(uid),
    });
    if (!findotheruser)
      throw new HttpException(
        {
          message: 'حساب یافت نشد',
          description: 'User not found',
          statusCode: HttpStatus.NOT_FOUND,
        },
        HttpStatus.NOT_FOUND,
      );
    const payload = {
      sub: findotheruser._id,
      role: findotheruser.role,
      username: findotheruser.username,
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
    await this.codeModel.deleteMany({ uid: findotheruser._id });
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
      uid: findotheruser._id,
    };

    await this.codeModel.create(data);
    return {
      accessToken,
      refreshToken,
    };
  }
}

// 47565620
