import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Machine } from 'src/schemas/admin/machines.shcema';
import { IAddMachine, ISatatuse } from './interface/add_machine.interface';
import { errorException } from 'src/util/exception';
import { TypeRepair } from 'src/schemas/admin/type_repair.schema';
import { AddRepairType } from './interface/add_repair_type.interface';
import { LCKeep } from 'src/schemas/learning/LCKeeper.schema';
import { LCSolveProblem } from 'src/schemas/learning/lCSolveProblem.schema';
import { ServiceType } from 'src/schemas/admin/service_type.schema';
import { OnEvent } from '@nestjs/event-emitter';
import { Socket } from 'socket.io';
import { User } from 'src/schemas/users/users.schema';
import { ConnectionSoket } from 'src/schemas/connection/connection.schema';
import { Roles, UserState } from 'src/constanse/enums';
import { Driver } from 'src/schemas/users/driver.schema';
import { FleetManager } from 'src/schemas/users/fleetmanager.schema';
import { Repairmanager } from 'src/schemas/users/repairmanager.schema';
import { Technician } from 'src/schemas/users/technician.schema';
import { Result } from 'src/schemas/repair/primery_accept.schema';
import { Employe } from 'src/schemas/users/employe.schema';
import { AddEmployeInput } from 'src/office/employment/interface/add.empt.i';
import { WorkShop } from 'src/schemas/office/workshop.shamema';

@Injectable()
export class AdminService {
  constructor(
    @InjectModel(Machine.name) private readonly machineModel: Model<Machine>,
    @InjectModel(TypeRepair.name)
    private readonly typeRepairModel: Model<TypeRepair>,
    @InjectModel(LCKeep.name)
    private readonly lCKeepModel: Model<LCKeep>,
    @InjectModel(LCSolveProblem.name)
    private readonly lCSolveProblemModel: Model<LCSolveProblem>,
    @InjectModel(ServiceType.name)
    private readonly serviceTypeModel: Model<ServiceType>,
    @InjectModel(ConnectionSoket.name)
    private readonly Connectionmodel: Model<ConnectionSoket>,
    @InjectModel(Driver.name)
    private readonly driverModel: Model<Driver>,
    @InjectModel(FleetManager.name)
    private readonly fleetmanagerModel: Model<FleetManager>,
    @InjectModel(Repairmanager.name)
    private readonly repairmanagerModel: Model<Repairmanager>,
    @InjectModel(Technician.name)
    private readonly technicianModel: Model<Technician>,
    @InjectModel(User.name) private readonly userModel: Model<User>,
    @InjectModel(Employe.name) private readonly emplyeModel: Model<Employe>,
    @InjectModel(WorkShop.name) private readonly workShopModel: Model<WorkShop>,
  ) {}

  async addMachine(machineField: IAddMachine) {
    if (machineField._id) {
      const machine = await this.machineModel.findOneAndUpdate(
        { _id: new Types.ObjectId(machineField._id) },
        {
          $set: {
            typeMachein: machineField.typeMachein,
            type: machineField.type,
            model: machineField.model,
            ...(machineField.image ? { image: machineField.image } : {}),
            description: machineField.description,
          },
        },

        // 返回成功信息
      );
      return {
        message: 'succes',
        description: 'succes',
        statusCode: '202',
      };
      // 否则，创建新的机器
    }
    const { _id, ...dataWithoutId } = machineField;
    const machine = await this.machineModel.create(dataWithoutId);
    // 如果机器不存在，抛出异常
    machine.save();
    if (!machine)
      // 返回成功信息
      errorException('رکورد فوق صبت نمی شود.', HttpStatus.BAD_REQUEST);
    return {
      message: 'succes',
      description: 'succes',
      statusCode: '202',
    };
  }
  async createEmploye(employeData: AddEmployeInput) {
    // ساخت یوزر جدید برای کارمند
    const userData = {
      username: employeData.mobile,
      mobile: employeData.mobile,
      password: employeData.mobile,
      role: employeData.role,
      roles: employeData.roles,
      state: UserState.ACTIVE,
    };

    const user = await this.userModel.create(userData);
    if (!user || !user._id) {
      throw new HttpException(
        {
          message: 'یوزر ایجاد نشد',
          description: 'username is not correct',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    }

    const itemdatas = {
      uid: user._id,
      name: employeData.name,
      semat: employeData.semat,
      imageprofile: '',
      accessmenu: employeData.menu,
    };

    const result = await this.emplyeModel.create(itemdatas);
    return result;
  }
  async addTypeRepair(typeRepairField: any) {
    if (typeRepairField._id && typeRepairField.action === 'update') {
      const typeRepair = await this.typeRepairModel.findOneAndUpdate(
        { _id: new Types.ObjectId(typeRepairField._id) },
        {
          $set: {
            name: typeRepairField.name,
          },
        },
      );
      return typeRepair;
    } else if (typeRepairField._id && typeRepairField.action === 'delete') {
      const typeRepair = await this.typeRepairModel.deleteOne({
        _id: new Types.ObjectId(typeRepairField._id),
      });
      return typeRepair;
    }
    const typeRepair = await this.typeRepairModel.create(typeRepairField);
    typeRepair.save();
    if (!typeRepair)
      errorException('رکورد فوق ثبت نمی شود.', HttpStatus.BAD_REQUEST);
    return {
      message: 'succes',
      description: 'succes',
      statusCode: '202',
    };
  }

  async addlcKeep(lck: any) {
    if (lck._id && lck.action === 'update') {
      const lckeep = await this.lCKeepModel.findOneAndUpdate(
        { _id: new Types.ObjectId(lck._id) },
        {
          $set: {
            name: lck.name,
            howDoneService: lck.howDoneService,
          },
        },
      );
      return lckeep;
    } else if (lck._id && lck.action === 'delete') {
      const lckeep = await this.lCKeepModel.deleteOne({
        _id: new Types.ObjectId(lck._id),
      });
      return lckeep;
    }
    const { _id, ...data } = lck;
    const lckeep = await this.lCKeepModel.create(data);
    return lckeep;
  }

  async addlcsolve(lcsolve: any) {
    if (lcsolve._id && lcsolve.action === 'update') {
      const lcsolvepropblem = await this.lCSolveProblemModel.findOneAndUpdate(
        { _id: new Types.ObjectId(lcsolve._id) },
        {
          $set: {
            typeproblem: lcsolve.typeproblem,
            reasonProblem: lcsolve.reasonProblem,
            waysProblem: lcsolve.waysProblem,
          },
        },
      );
      return lcsolvepropblem;
    } else if (lcsolve._id && lcsolve.action === 'delete') {
      const lcsolvepropblem = await this.lCSolveProblemModel.deleteOne({
        _id: new Types.ObjectId(lcsolve._id),
      });
      return lcsolvepropblem;
    }
    const { _id, ...data } = lcsolve;
    const lcsolvepropblem = await this.lCSolveProblemModel.create(data);
    return lcsolvepropblem;
  }
  async addService(service: any) {
    if (service._id && service.action === 'update') {
      const addService = await this.serviceTypeModel.findOneAndUpdate(
        { _id: new Types.ObjectId(service._id) },
        {
          $set: {
            name: service.name,
            duration: service.duration,
          },
        },
      );
      return addService;
    } else if (service._id && service.action === 'delete') {
      const addService = await this.serviceTypeModel.deleteOne({
        _id: new Types.ObjectId(service._id),
      });
      return addService;
    }
    const addService = await this.serviceTypeModel.create(service);
    return addService;
  }
  @OnEvent('admin.websoketet.createConnection')
  async createConnection(data: any) {
    const isExist = await this.userModel.findOne({
      _id: new Types.ObjectId(data.uid),
    });
    if (isExist) {
      await this.Connectionmodel.findOneAndUpdate(
        { uid: new Types.ObjectId(data.uid.toString().trim()) },
        {
          $set: {
            ip: data.ip,
            userAgent: data.userAgent,
            clientId: data.clientId,
            token: data.token,
            origin: data.origin,
            connectedAt: data.connectedAt,
            disconnectedAt: null,
          },
        },
        {
          upsert: true,
        },
      );
    }
    return;
  }
  @OnEvent('admin.websoketet.updateLastConnection')
  async updateLastConnection(data: any) {
    return this.Connectionmodel.findOneAndUpdate(
      { uid: new Types.ObjectId(data.uid) },
      { $set: { disconnectedAt: data.update ?? new Date() } },
    );
  }
  @OnEvent('admin.websoketet.disconnect')
  async updateDisConnection(data: any) {
    return this.Connectionmodel.findOneAndUpdate(
      { clientId: data.clientId },
      {
        $set: {
          ip: data.ip, // قبلاً نوشته بودی data.id اشتباه بود!
          userAgent: data.userAgent,
          origin: data.origin,
          disconnectedAt: data.update ?? new Date(),
        },
      },
    );
  }
  async websoketDetails() {
    const result = await this.Connectionmodel.find({})
      .populate({
        path: 'uid',
        select: 'username role -_id',
      })
      .select('-token');
    return result;
  }

  async amarUser() {
    const rawResult = await this.userModel.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 },
        },
      },
    ]);

    const roleCounts = rawResult.reduce((acc, item) => {
      acc[item._id] = item.count;
      return acc;
    }, {});
    return roleCounts;
  }

  async statusUser(ietm: ISatatuse) {
    const user = await this.userModel.findOne({ username: ietm.username });
    const statuse =
      user.state === UserState.ACTIVE ? UserState.INACTIVE : UserState.ACTIVE;

    await this.userModel.findOneAndUpdate(
      { username: ietm.username },
      { $set: { state: statuse } },
    );
    switch (user.role) {
      case Roles.DRIVER:
        await this.driverModel.findOneAndUpdate(
          { uid: user._id },
          { $set: { state: statuse } },
        );
        break;
      case Roles.FLEETMANAGER:
        await this.fleetmanagerModel.findOneAndUpdate(
          { uid: user._id },
          { $set: { state: statuse } },
        );
        break;
      case Roles.REPAIRMANAGER:
        await this.repairmanagerModel.findOneAndUpdate(
          { uid: user._id },
          { $set: { state: statuse } },
        );
        break;
      case Roles.THECHNECIAN:
        await this.technicianModel.findOneAndUpdate(
          { uid: user._id },
          { $set: { state: statuse } },
        );
        break;
      default:
        break;
    }

    return {
      statuse: 202,
    };
  }
}
