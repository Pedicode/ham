import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Driver } from 'src/schemas/users/driver.schema';
import { CreateAllUserDto } from 'src/user/dto/user_create.dto';
import {
  IAddMAchineFile,
  IModifyKilometer,
  IModifyMachine,
} from './interface/add_machine.interface';
import { MachineUser } from 'src/schemas/machine/user.machine.schema';
import { TypeRepair } from 'src/schemas/admin/type_repair.schema';
import {
  IAcceptForm,
  IFinalRequest,
  IRequestRepair,
} from 'src/repair/interface/request_repair.interface';
import { Activiation, RepairEnumStatus } from 'src/constanse/enums';
import { RequestRepair } from 'src/schemas/repair/request_repair.schema';
import { FleetManager } from 'src/schemas/users/fleetmanager.schema';
import { delivery } from './interface/create_driver.i';

import { ISendToAccept } from 'src/repairmanager/interface/action_req.iterface';
import { IDeleteConsildering } from 'src/repair/interface/repair.interface';
import { CarWash } from 'src/schemas/machine/car_wash.shcema';
import { ChangeOil } from 'src/schemas/machine/change_oil.schema';

@Injectable()
export class DriverService {
  constructor(
    @InjectModel(Driver.name) private readonly driverModle: Model<Driver>,
    @InjectModel(MachineUser.name)
    private readonly machineUserModel: Model<MachineUser>,
    @InjectModel(TypeRepair.name)
    private readonly typeRepiarModle: Model<TypeRepair>,
    @InjectModel(RequestRepair.name)
    private readonly requestRepairModel: Model<RequestRepair>,
    @InjectModel(FleetManager.name)
    private readonly fleetManagerModel: Model<FleetManager>,
    @InjectModel(CarWash.name)
    private readonly carwashModel: Model<CarWash>,
    @InjectModel(ChangeOil.name)
    private readonly changeOilModle: Model<ChangeOil>,
    private eventEmitter: EventEmitter2,
  ) {}
  @OnEvent('user.driver.created')
  async createDriver(user: CreateAllUserDto) {
    console.log(user);
    if (user.centrUsername) {
      const driver = await this.driverModle.create(user);
      driver.save();
      const fleet = await this.fleetManagerModel.updateOne(
        {
          _id: new Types.ObjectId(user.centrUsername),
        },
        {
          $push: {
            drivers: driver._id,
          },
        },
      );
    } else {
      const { centrUsername, ...data } = user;
      const driver = await this.driverModle.create(data);
      driver.save();
    }
  }

  async getAllMachin(user: any) {
    const machines: any[] = await this.machineUserModel
      .find({
        driverId: {
          $elemMatch: {
            uid: new Types.ObjectId(user.sub),
            status: 'active',
          },
        },
      })
      .populate({
        path: 'machineID',
        select: '-_id typeMachein type description model image kilometers',
      })
      .select('-uidCreate -driverId')
      .exec();
    return machines;
  }
  async profile(user: any) {
    const driver = await this.driverModle
      .findOne({ uid: user.sub })
      .select('-_id -uid -createdAt')
      .populate({ path: 'uid', select: '-_id username' })

      .exec();
    if (!driver)
      throw new HttpException(
        {
          message: 'شما مجوز دسترسی به این سرویس را ندارید',
          description: 'You do not have permission to access this service',
          statusCode: HttpStatus.FORBIDDEN,
        },
        HttpStatus.FORBIDDEN,
      );

    return driver;
  }

  async addMachine(machineFiled: IAddMAchineFile) {
    let data: any;

    const pelacksys = `${machineFiled.pelack.join('')}`;

    const existMachin = await this.machineUserModel.findOne({
      pelacksys: pelacksys,
    });

    const driver = await this.driverModle.findOne({
      uid: new Types.ObjectId(machineFiled.driverId[0].uid),
    });
    if (existMachin) {
      const addDriver = await this.machineUserModel.updateOne(
        { _id: existMachin._id },
        {
          $push: {
            driverId: { uid: machineFiled.driverId[0].uid },
          },
          $set: {
            kilometers: {
              kilometer: machineFiled.kilometers.kilometer,
              updateAt: new Date(),
            },
          },
        },
      );
      if (existMachin.fleetmanager) {
        await this.fleetManagerModel
          .findByIdAndUpdate(
            existMachin.fleetmanager,
            {
              $addToSet: {
                drivers: driver._id,
                machines: existMachin._id,
              },
            }, // Add the driver only if not already present
          )
          .exec();
      }
      return {
        message: 'success',
        description: 'success',
        statusCode: HttpStatus.CREATED,
      };
    }

    data = {
      machineID: machineFiled.machineID,
      uidCreate: machineFiled.uidCreate,
      pelack: machineFiled.pelack,
      pelacksys,
      description: machineFiled.description,
      owner: machineFiled.owner,
      kilometers: machineFiled.kilometers,
      driverId: machineFiled.driverId,
    };

    if (machineFiled.fleetmanager)
      data.fleetmanager = machineFiled.fleetmanager;
    const machine = await this.machineUserModel.create(data);
    machine.save();
    if (machine.fleetmanager) {
      await this.fleetManagerModel
        .findByIdAndUpdate(
          machine.fleetmanager,
          {
            $addToSet: {
              drivers: driver._id,
              machines: machine._id,
            },
          }, // Add the driver only if not already present
        )
        .exec();
    }
    return {
      message: 'success',
      description: 'success',
      statusCode: HttpStatus.CREATED,
    };
  }

  async getMachine(idm: string) {
    const machine = await this.machineUserModel
      .findOne({ _id: idm })
      .populate({
        path: 'machineID',
        select: '-_id typeMachein type description model image',
      })
      .populate({ path: 'fleetmanager', select: 'workshop' })
      .exec();

    return machine;
  }

  async getRepairItems() {
    return await this.typeRepiarModle.find().select('_id name').exec();
  }

  async requestRepair(data: IRequestRepair, uid: string) {
    const driver = await this.driverModle.findOne({ uid: uid });
    if (!driver)
      throw new HttpException(
        {
          message: 'شما مجوز دسترسی به این سرویس را ندارید',
          description: 'You do not have permission to access this service',
          statusCode: HttpStatus.FORBIDDEN,
        },
        HttpStatus.FORBIDDEN,
      );

    const machine: MachineUser = await this.machineUserModel.findOne({
      _id: data.machineID,
      driverId: {
        $elemMatch: {
          uid: uid,
          status: 'active',
        },
      },
    });
    if (!machine)
      throw new HttpException(
        {
          message: 'ماشن به این مشخصه یافت نشد',
          description: 'There is not this machine',
          statusCode: HttpStatus.NOT_FOUND,
        },
        HttpStatus.FORBIDDEN,
      );
    if (machine.fleetmanager) {
      data.fleetId = machine.fleetmanager;
      data = {
        ...data,
        status: [
          ...(data.status || []),
          {
            status: RepairEnumStatus.REQUEST_TO_FLEET,
            uidRequest: new Types.ObjectId(uid),
          },
        ],
      };
    } else {
      data = {
        ...data,
        status: [
          ...(data.status || []),
          {
            status: machine.owner
              ? RepairEnumStatus.REQUEST_DRIVER_SEND_DATE
              : RepairEnumStatus.REQUEST_TO_REPAIR_MANAGER,
            uidRequest: new Types.ObjectId(uid),
          },
        ],
      };
    }
    data = { ...data, driverId: driver._id };
    data = { ...data, uidRequest: new Types.ObjectId(uid) };

    const result = this.eventEmitter.emit('request.repair.created', data);
    return '';
  }

  async getRequestReapir(uid: string, mid: string) {
    const driver = await this.driverModle.findOne({ uid: uid });
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          driverId: driver._id,
          machineID: new Types.ObjectId(mid),
        },
      },
      {
        $addFields: {
          lastStatus: {
            $arrayElemAt: ['$status', -1], // Extract the last status in the array
          },
        },
      },
      {
        $addFields: {
          lastStatus: {
            $ifNull: [{ $arrayElemAt: ['$status', -1] }, { status: null }],
          },
        },
      },
      {
        $match: {
          $expr: {
            $and: [
              { $ne: ['$lastStatus', null] }, // Ensure lastStatus exists
              {
                $not: {
                  $in: [
                    '$lastStatus.status',
                    [
                      RepairEnumStatus.DELIVERED,
                      RepairEnumStatus.NOT_ACCEPTABLE_BY_FLEET,
                      RepairEnumStatus.NOT_ACCEPTABLE_BY_REPAIR_MANAGER,
                      RepairEnumStatus.CANCEL_BY_REQUESTER,
                    ],
                  ],
                },
              },
            ],
          },
        },
      },
      {
        $lookup: {
          from: 'repairmanagers', // The name of the collection for Repairmanager
          localField: 'repairManagerId',
          foreignField: '_id',
          as: 'repairManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$repairManagerDetails',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'fleetmanagers', // The name of the collection for Repairmanager
          localField: 'fleetId',
          foreignField: '_id',
          as: 'fleetManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$fleetManagerDetails',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'machineusers', // The name of the collection for Repairmanager
          localField: 'machineID',
          foreignField: '_id',
          as: 'machineDetails',
        },
      },
      {
        $unwind: {
          path: '$machineDetails',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $project: {
          lastStatus: 1,
          requestRepairList: 1,
          createdAt: 1,
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
          },
          fleetManagerDetails: {
            workshop: 1,
            logo: 1,
          },
          machineDetails: {
            owner: 1,
          },
          dateAction: 1,
          acceptMachin: 1,
        },
      },
    ]);
    const totalFinalFee = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(result[0]._id),
        },
      },
      {
        $unwind: {
          path: '$requestRepairList',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $unwind: {
          path: '$requestRepairList.considering',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $group: {
          _id: null,
          totalFinalFee: {
            $sum: {
              $toDouble: {
                $ifNull: ['$requestRepairList.considering.finalfee', '0'], // Handle null or missing values
              },
            },
          },
          totalTechFee: {
            $sum: {
              $toDouble: {
                $ifNull: ['$requestRepairList.considering.feeRepairman', '0'], // Handle null or missing values
              },
            },
          },
        },
      },
    ]);
    const totalFinalFeeResult = totalFinalFee[0] || {
      totalFinalFee: 0,
      totalTechFee: 0,
    };
    return { ...result[0], totalFinalFee: totalFinalFeeResult.totalFinalFee };
  }
  async archiveRepaird(uid: string, mid: string) {
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          uidRequest: new Types.ObjectId(uid),
          machineID: new Types.ObjectId(mid),
        },
      },
      {
        $addFields: {
          lastStatus: {
            $ifNull: [{ $arrayElemAt: ['$status', -1] }, { status: null }],
          },
        },
      },
      {
        $match: {
          'lastStatus.status': RepairEnumStatus.DELIVERED, // Direct field matching
        },
      },
      {
        $lookup: {
          from: 'repairmanagers', // Replace with the actual collection name for Repairmanager
          localField: 'repairManagerId',
          foreignField: '_id',
          as: 'repairManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$repairManagerDetails',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: 'fleetmanagers', // Replace with the actual collection name for FleetManager
          localField: 'fleetId',
          foreignField: '_id',
          as: 'fleetManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$fleetManagerDetails',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: 'machineusers', // The name of the collection for Repairmanager
          localField: 'machineID',
          foreignField: '_id',
          as: 'machineDetails',
        },
      },
      {
        $unwind: {
          path: '$machineDetails',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $project: {
          lastStatus: 1,
          requestRepairList: 1,
          createdAt: 1,
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
          },
          fleetManagerDetails: {
            workshop: 1,
            logo: 1,
          },
          machineDetails: {
            owner: 1,
          },
          dateAction: 1,
          delivery: 1,
          acceptMachin: 1,
        },
      },
    ]);

    return result;
  }
  async delivery(item: delivery, user: any) {
    const request = await this.requestRepairModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(item.idr),
      },
      {
        $push: {
          status: {
            status: RepairEnumStatus.DELIVERED,
            uidRequest: new Types.ObjectId(user.sub),
          },
        },
        $set: {
          delivery: {
            userId: new Types.ObjectId(user.sub),
            nameOther: item.nameOther,
            kilometer: item.kilometer,
          },
          $push: {
            listAcceptItemRepaired: {
              $each: item.listAcceptItemRepaired,
            },
          },
        },
      },
    );
    return request;
  }

  async dateTosendAccept(item: ISendToAccept, user: any) {
    const data = {
      status: RepairEnumStatus.REQUEST_DRIVER_SEND_DATE,
      uidRequest: user.sub,
    };
    const result = await this.requestRepairModel.updateOne(
      { _id: new Types.ObjectId(item.idr) },
      {
        $push: {
          status: data,
        },
        'dateAction.sendToRepairAt': item.date,
      },
    );
    if (!result)
      throw new HttpException(
        {
          message: 'درخواست ثبت نشد .مشگلی پیش آمده است',
          description: 'request has nat saved',
          statusCode: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    const getId = await this.requestRepairModel.findOne({
      _id: new Types.ObjectId(item.idr),
    });

    if (getId.repairManagerId) {
      const not = {
        userId: getId.repairManagerId,
        message: 'refresh_acceptrequest',
      };
      const message = {
        userId: getId.repairManagerId,
        message:
          'شما یک درخواست جدید از سمت راننده جهت تایید تاریخ و زمان سرویس دهی دارید ',
      };
      this.eventEmitter.emit('not.message.created', not);
      this.eventEmitter.emit('message.created', message);
    }

    return result;
  }

  async cheupReaderFleeterAction(item: IDeleteConsildering) {
    const initialRequest = await this.requestRepairModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(item.idr),
        'requestRepairList._id': new Types.ObjectId(item.idrequestItem),
        'requestRepairList.considering._id': new Types.ObjectId(
          item.idConsider,
        ),
      },
      {
        $set: {
          'requestRepairList.$[outer].considering.$[inner].status': item.status,
        },
      },
      {
        arrayFilters: [
          { 'outer._id': new Types.ObjectId(item.idrequestItem) },
          { 'inner._id': new Types.ObjectId(item.idConsider) },
        ],
      },
    );
    return initialRequest;
  }
  async acceptRepairmanet(item: IFinalRequest, user: any) {
    const data = {
      status: item.status,
      uidRequest: user.sub,
    };

    const result = await this.requestRepairModel.updateOne(
      { _id: new Types.ObjectId(item.idr) },
      {
        $push: {
          status: data,
        },
      },
    );
    const getId = await this.requestRepairModel.findOne({
      _id: new Types.ObjectId(item.idr),
    });
    const not = {
      userId: getId.repairManagerId,
      message: 'refetch_WaitingAccept',
    };
    const message = {
      userId: getId.repairManagerId,
      message: 'تعمیرکار محترم کارفرما وضعیت چکاب اولیه را مشخص کرده است',
    };
    this.eventEmitter.emit('not.message.created', not);
    this.eventEmitter.emit('message.created', message);
    return result;
  }

  async acceptform(item: IAcceptForm) {
    const getId = await this.requestRepairModel.findOne({
      _id: new Types.ObjectId(item.idr),
    });
    if (item.status === 'first') {
      const result = await this.requestRepairModel.updateOne(
        { _id: new Types.ObjectId(item.idr) },
        {
          'acceptMachin.statusFirs': Activiation.ACTIVE,
        },
      );
      const message = {
        userId: getId.repairManagerId,
        message: 'راننده فرم پذیرش را تکمیل کرده است',
      };
      this.eventEmitter.emit('message.created', message);
    } else if (item.status === 'last') {
      const result = await this.requestRepairModel.updateOne(
        { _id: new Types.ObjectId(item.idr) },
        {
          'acceptMachin.statuslast': Activiation.ACTIVE,
        },
      );
      const message = {
        userId: getId.repairManagerId,
        message: 'راننده فرم تحویل ماشین و خر.ج از کارگاه را تکمیل کرده است',
      };
      this.eventEmitter.emit('message.created', message);
    }

    return { accept: true };
  }

  async modifyKilometer(item: IModifyKilometer) {
    const result = await this.machineUserModel.findOneAndUpdate(
      { _id: new Types.ObjectId(item.machineID) },
      {
        $set: {
          kilometers: { kilometer: item.kilometer, updateAt: new Date() },
        },
      },
    );
    return result;
  }

  async modifyMachine(item: IModifyMachine) {
    const fields = ['pelack', 'owner', 'fleetmanager'];

    const updateFields = fields.reduce(
      (acc, key) => {
        if (item[key] !== undefined) {
          acc[key] = item[key];
        }
        return acc;
      },
      {} as Record<string, any>,
    );
    const result = await this.machineUserModel.findOneAndUpdate(
      { _id: new Types.ObjectId(item._id) },
      { $set: updateFields },
    );
    return result;
  }
  async carwash(idMachine: string) {
    const result = await this.carwashModel
      .findOne({
        machineID: new Types.ObjectId(idMachine),
      })
      .sort({ createdAt: -1 })
      .select('operations');

    return result.operations;
  }

  async chaingeoil(idMachine: string) {
    const result = await this.changeOilModle
      .findOne({
        machineID: new Types.ObjectId(idMachine),
      })
      .sort({ createdAt: -1 })
      .select('operations');

    return result.operations;
  }
}
