import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { RequestRepair } from 'src/schemas/repair/request_repair.schema';
import { FleetManager } from 'src/schemas/users/fleetmanager.schema';
import { CreateAllUserDto } from 'src/user/dto/user_create.dto';
import { IUpdateRequestState } from './interface/update_status..interface';
import {
  IFinalRequest,
  IRequestRepairUpdate,
  ISendToRepair,
} from 'src/repair/interface/request_repair.interface';
import { Activiation, RepairEnumStatus } from 'src/constanse/enums';
import { IDeleteConsildering } from 'src/repair/interface/repair.interface';
import { MachineUser } from 'src/schemas/machine/user.machine.schema';
import { Driver } from 'src/schemas/users/driver.schema';
import { CarWash } from 'src/schemas/machine/car_wash.shcema';
import { ChangeOil } from 'src/schemas/machine/change_oil.schema';
import { User } from 'src/schemas/users/users.schema';
import { Gas } from 'src/schemas/machine/gas.schema';
import { ReportMachine } from 'src/schemas/machine/report.schema';

@Injectable()
export class FleetmanagerService {
  constructor(
    @InjectModel(FleetManager.name)
    private readonly fleetManagerModle: Model<FleetManager>,
    @InjectModel(RequestRepair.name)
    private readonly requestRepairModel: Model<RequestRepair>,
    private eventEmitter: EventEmitter2,
    @InjectModel(MachineUser.name)
    private readonly machineUserModel: Model<MachineUser>,
    @InjectModel(Driver.name)
    private readonly driverModel: Model<Driver>,
    @InjectModel(CarWash.name)
    private readonly carwashModel: Model<CarWash>,
    @InjectModel(ChangeOil.name)
    private readonly chaingeOilModel: Model<ChangeOil>,
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    @InjectModel(Gas.name)
    private readonly gasModle: Model<Gas>,
    @InjectModel(ReportMachine.name)
    private readonly reportMachinModle: Model<ReportMachine>,
  ) {}

  @OnEvent('user.fleetmanager.created')
  async createDriver(user: CreateAllUserDto) {
    const driver = await this.fleetManagerModle.create(user);
    driver.save();
  }

  async getAllDerivers(user: any) {
    const drivers = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .populate({
        path: 'drivers',
        populate: { path: 'uid', select: '_id username mobile' },
      })
      .select('drivers')
      .exec();
    return drivers.drivers;
  }
  async getAllMachines(user: any) {
    const machines = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .populate({
        path: 'machines',
        select: '-uidCreate -owner -fleetmanager',
        populate: {
          path: 'machineID', // Populate the machineID field inside each MachineUser
          select: '-uidAdd',

          // Specify the model name for the machineID reference
        },
      })

      .select('machines')
      .exec();
    return machines;
  }

  async getRequestRepair(user: any) {
    const fleet = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          fleetId: fleet._id,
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
        $match: {
          'lastStatus.status': 'request_to_fleet', // Filter only if the last status matches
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return result;
  }
  async getRequestSendToRepair(user: any) {
    const fleet = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          fleetId: fleet._id,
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
        $match: {
          'lastStatus.status': 'accept_by_fleetrmanager_send_date', // Filter only if the last status matches
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // Ensure lastStatus is not null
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return result;
  }
  async getRequestWatingSendToRepair(user: any) {
    const fleet = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          fleetId: fleet._id,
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
        $match: {
          'lastStatus.status': 'accept_by_repairmanager_send_date', // Filter only if the last status matches
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // Ensure lastStatus is not null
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return result;
  }

  async getRequestWaiting(user: any) {
    const fleet = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          fleetId: fleet._id,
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
        $match: {
          'lastStatus.status': 'send_checklist_to_accept', // Filter only if the last status matches
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // Ensure lastStatus is not null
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return result;
  }
  async getMachinGetInPlace(user: any) {
    const fleet = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          fleetId: fleet._id,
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
        $match: {
          'lastStatus.status': 'accept_repair_checking', // Filter only if the last status matches
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // Ensure lastStatus is not null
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return result;
  }
  async getStatusCounts(user: any) {
    const fleet = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .exec();
    const statuses = [
      'request_to_fleet',
      'repairing',
      'delivery',
      'finished_repairing',
      'delivered',
    ];

    const counts = await this.requestRepairModel.aggregate([
      {
        $match: {
          fleetId: fleet._id,
        },
      },
      {
        $addFields: {
          lastStatus: {
            $arrayElemAt: ['$status', -1], // get last item in status array
          },
        },
      },
      {
        $match: {
          'lastStatus.status': { $in: statuses },
        },
      },
      {
        $group: {
          _id: '$lastStatus.status',
          count: { $sum: 1 },
        },
      },
    ]);

    // Initialize the result with zero for all statuses
    let result = statuses.reduce((acc, status) => {
      acc[status] = 0;
      return acc;
    }, {});

    // Update the result with actual counts
    counts.forEach((item) => {
      result[item._id] = item.count;
    });

    result = {
      ...result,
      drivers: fleet.drivers.length,
      machines: fleet.machines.length,
    };
    return result;
  }

  async statusAction(data: IUpdateRequestState) {
    const result = await this.requestRepairModel.updateOne(
      {
        _id: new Types.ObjectId(data.idr),
        'requestRepairList._id': new Types.ObjectId(data.idm),
      },
      {
        $set: { 'requestRepairList.$.status': data.status },
      },
    );
    const request = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(data.idr),
        },
      },
      {
        $addFields: {
          filteredStatus: {
            $filter: {
              input: '$status',
              as: 'statusItem',
              cond: {
                $or: [
                  { $eq: ['$$statusItem.status', 'request_to_fleet'] },
                  {
                    $eq: [
                      '$$statusItem.status',
                      'accept_by_fleetrmanager_send_date',
                    ],
                  },
                  {
                    $eq: [
                      '$$statusItem.status',
                      'accept_by_repairmanager_send_date',
                    ],
                  },
                ],
              },
            },
          },
        },
      },
      {
        $addFields: {
          lastStatus: {
            $arrayElemAt: ['$filteredStatus', -1], // Get the last element
          },
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // Ensure lastStatus is not null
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return request[0];
  }

  async updateAddItemRequest(item: IRequestRepairUpdate) {
    const result = await this.requestRepairModel.updateOne(
      { _id: new Types.ObjectId(item.idr) },
      {
        $push: {
          requestRepairList: { $each: item.request },
        },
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

    const request = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(item.idr),
        },
      },
      {
        $addFields: {
          filteredStatus: {
            $filter: {
              input: '$status',
              as: 'statusItem',
              cond: {
                $or: [
                  { $eq: ['$$statusItem.status', 'request_to_fleet'] },
                  {
                    $eq: [
                      '$$statusItem.status',
                      'accept_by_fleetrmanager_send_date',
                    ],
                  },
                  {
                    $eq: [
                      '$$statusItem.status',
                      'accept_by_repairmanager_send_date',
                    ],
                  },
                ],
              },
            },
          },
        },
      },
      {
        $addFields: {
          lastStatus: {
            $arrayElemAt: ['$filteredStatus', -1], // Get the last element
          },
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // Ensure lastStatus is not null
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return request[0];
  }

  async sendToRepairManager(item: ISendToRepair, user: any) {
    if (!item.idr) {
      throw new HttpException(
        {
          message: 'درخواست ثبت نشد .مشگلی پیش آمده است',
          description: 'request has nat saved',
          statusCode: HttpStatus.BAD_REQUEST,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    const data = {
      status: RepairEnumStatus.ACCEPT_BY_FLEETER_MANAGER_SEND_DATE,
      uidRequest: user.sub,
    };
    const result = await this.requestRepairModel.updateOne(
      { _id: new Types.ObjectId(item.idr) },
      {
        $push: {
          status: data,
        },
        'dateAction.sendToRepairAt': item.date,
        repairManagerId: item.idt,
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
    const request = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(item.idr),
        },
      },
      {
        $addFields: {
          filteredStatus: {
            $filter: {
              input: '$status',
              as: 'statusItem',
              cond: {
                $or: [
                  { $eq: ['$$statusItem.status', 'request_to_fleet'] },
                  {
                    $eq: [
                      '$$statusItem.status',
                      'accept_by_fleetrmanager_send_date',
                    ],
                  },
                  {
                    $eq: [
                      '$$statusItem.status',
                      'accept_by_repairmanager_send_date',
                    ],
                  },
                ],
              },
            },
          },
        },
      },
      {
        $addFields: {
          lastStatus: {
            $arrayElemAt: ['$filteredStatus', -1], // Get the last element
          },
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // Ensure lastStatus is not null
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return request[0];
  }

  async cheupReaderFleeter(id: string) {
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(id),
        },
      },
      {
        $unwind: {
          path: '$requestRepairList',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
        },
      },
      {
        $lookup: {
          from: 'technicians', // نام مجموعه برای تکنسین‌ها
          localField: 'requestRepairList.uidTechnician.idt',
          foreignField: '_id',
          as: 'requestRepairList.uidTechnicianDetails',
        },
      },
      {
        $addFields: {
          'requestRepairList.uidTechnicianDetails': {
            $cond: {
              if: { $isArray: '$requestRepairList.uidTechnicianDetails' },
              then: '$requestRepairList.uidTechnicianDetails', // در صورتی که آرایه باشد، همان را نگه می‌دارد
              else: ['$requestRepairList.uidTechnicianDetails'], // اگر تکی باشد، در یک آرایه قرار می‌دهد
            },
          },
        },
      },
      {
        $group: {
          _id: '$_id',
          requestRepairList: { $push: '$requestRepairList' },
          createdAt: { $first: '$createdAt' },
          dateAction: { $first: '$dateAction' },
        },
      },
      {
        $project: {
          status: 1,
          requestRepairList: {
            name: 1,
            description: 1,
            userRequest: 1,
            status: 1,
            _id: 1,
            createdAt: 1,
            statusReapirmanager: 1,
            considering: 1,
          },
          createdAt: 1,
          dateAction: 1,
        },
      },
    ]);

    const totalFinalFee = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(id),
        },
      },
      {
        $unwind: '$requestRepairList', // Unwind requestRepairList
      },
      {
        $unwind: '$requestRepairList.considering', // Unwind considering array
      },
      {
        $match: {
          'requestRepairList.considering.status': {
            $in: ['active', 'unkown'],
          }, // Filter by status
        },
      },
      {
        $group: {
          _id: null, // No grouping by field, we want a total
          totalFinalFee: {
            $sum: {
              $toDouble: '$requestRepairList.considering.finalfee', // Convert string to number and sum
            },
          },
        },
      },
    ]);

    return {
      request: result[0],
      totalFinalFee: totalFinalFee.length
        ? totalFinalFee[0].totalFinalFee
        : 'Error',
    };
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
        // Return the updated document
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

  async getUnits(user: any) {
    const fleet = await this.fleetManagerModle
      .find({ centrUsername: user.username })
      .select('_id name workshop logo')
      .exec();
    return fleet;
  }

  async getRequestRepairing(user: any) {
    const fleet = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          fleetId: fleet._id,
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
        $match: {
          'lastStatus.status': 'repairing', // Filter only if the last status matches
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // Ensure lastStatus is not null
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return result;
  }
  async getAllrepared(user: any) {
    const fleet = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          fleetId: fleet._id,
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
        $match: {
          'lastStatus.status': 'delivered', // Filter only if the last status matches
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // Ensure lastStatus is not null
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return result;
  }

  async getOneRequest(idrequest: string) {
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idrequest),
        },
      },
      {
        $addFields: {
          lastStatus: {
            $arrayElemAt: ['$status', -1], // Extract the last status in the array
          },
        },
      },
      // {
      //   $match: {
      //     // Ensure all elements in requestRepairList have statusReapirmanager: 'finished_repairing'
      //     requestRepairList: {
      //       $not: {
      //         $elemMatch: {
      //           statusReapirmanager: { $ne: 'repairing' },
      //         },
      //       },
      //     },
      //   },
      // },
      {
        $unwind: {
          path: '$requestRepairList',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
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
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'technicians', // نام مجموعه برای تکنسین‌ها
          localField: 'requestRepairList.uidTechnician.idt',
          foreignField: '_id',
          as: 'requestRepairList.uidTechnicianDetails',
        },
      },
      {
        $addFields: {
          'requestRepairList.uidTechnicianDetails': {
            $cond: {
              if: { $isArray: '$requestRepairList.uidTechnicianDetails' },
              then: '$requestRepairList.uidTechnicianDetails', // در صورتی که آرایه باشد، همان را نگه می‌دارد
              else: ['$requestRepairList.uidTechnicianDetails'], // اگر تکی باشد، در یک آرایه قرار می‌دهد
            },
          },
        },
      },
      {
        $group: {
          _id: '$_id',
          lastStatus: { $first: '$lastStatus' },
          requestRepairList: { $push: '$requestRepairList' },
          createdAt: { $first: '$createdAt' },
          repairManagerDetails: { $first: '$repairManagerDetails' },
          fleetManagerDetails: { $first: '$fleetManagerDetails' },
          driverDetaile: { $first: '$driverDetaile' },
          machineDetails: { $first: '$machineDetails' },
          machine: { $first: '$machine' },
          acceptMachin: { $first: '$acceptMachin' },
          delivery: { $first: '$delivery' },
          dateAction: { $first: '$dateAction' },
        },
      },
      {
        $project: {
          status: 1,
          requestRepairList: {
            name: 1,
            description: 1,
            userRequest: 1,
            status: 1,
            _id: 1,
            createdAt: 1,
            uidTechnicianDetails: {
              _id: 1,
              name: 1,
              imageprofile: 1,
              filed: 1,
            },
            statusReapirmanager: 1,
            considering: 1,
            equepmentList: 1,
            repairment: 1,
          },
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
          },
          machineDetails: {
            pelack: 1,
            kilometers: { kilometer: 1 },
          },
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          acceptMachin: 1,
          createdAt: 1,
          dateAction: 1,
          delivery: 1,
          lastStatus: 1,
        },
      },
    ]);

    const feeEquempment = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idrequest),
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
          totalOrginalFeeEqepment: {
            $sum: {
              $toDouble: '$requestRepairList.equepmentList.orginalfee', // تبدیل رشته به عدد و جمع زدن
            },
          },
        },
      },
    ]);

    const feeRepairing = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idrequest),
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
          totalTechRepairing: {
            $sum: {
              $convert: {
                input: '$requestRepairList.repairment.feeRepairman',
                to: 'double',
                onError: 0, // Default to 0 if the value cannot be converted
                onNull: 0, // Default to 0 if the value is null
              },
            },
          },
        },
      },
    ]);

    const totalFinalFee = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idrequest),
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
              $convert: {
                input: '$requestRepairList.considering.finalfee',
                to: 'double',
                onError: 0,
                onNull: 0,
              },
            },
          },
          totalTechFee: {
            $sum: {
              $convert: {
                input: '$requestRepairList.considering.feeRepairman',
                to: 'double',
                onError: 0,
                onNull: 0,
              },
            },
          },
        },
      },
    ]);
    const totalFinalFeeAfter = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idrequest),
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
        $match: {
          'requestRepairList.considering.status': {
            $in: ['active', 'unknown'],
          },
        },
      },
      {
        $group: {
          _id: null,
          totalFinalFee: {
            $sum: {
              $convert: {
                input: '$requestRepairList.considering.finalfee',
                to: 'double',
                onError: 0,
                onNull: 0,
              },
            },
          },
        },
      },
    ]);

    return {
      request: result[0], // you might also want to check this
      feeEquempment: {
        final:
          feeEquempment.length > 0 ? feeEquempment[0].totalFinalFeeEqepment : 0,
      },
      feeRepairing: {
        final:
          feeRepairing.length > 0 ? feeRepairing[0].totalFinalRepairing : 0,
      },
      totalFinalFee:
        totalFinalFee.length > 0 ? totalFinalFee[0].totalFinalFee : 0,
      totalFinalFeeAfter:
        totalFinalFeeAfter.length > 0 ? totalFinalFeeAfter[0].totalFinalFee : 0,
    };
  }

  async getRequestDelivery(user: any) {
    const fleet = await this.fleetManagerModle
      .findOne({ uid: new Types.ObjectId(user.sub) })
      .exec();
    if (!fleet) {
      throw new Error('Fleet not found for this user');
    }
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          fleetId: fleet._id,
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
        $match: {
          'lastStatus.status': RepairEnumStatus.DELIVERING, // Filter only if the last status matches
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // Ensure lastStatus is not null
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return result;
  }
  async getRequestDelived(user: any) {
    const fleet = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .exec();
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          fleetId: fleet._id,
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
        $match: {
          'lastStatus.status': 'delivered', // Filter only if the last status matches
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // Ensure lastStatus is not null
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
        $lookup: {
          from: 'machines', // The name of the collection for Repairmanager
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allows null if no match is found
        },
      },
      {
        $lookup: {
          from: 'drivers', // The name of the collection for Repairmanager
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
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
          driverDetaile: {
            name: 1,
            imageprofile: 1,
          },
          machineDetails: {
            _id: 1,
            pelack: 1,
            description: 1,
            kilometers: 1,
            machineID: 1,
          },
          machine: {
            _id: 1,
            typeMachein: 1,
            type: 1,
            description: 1,
            model: 1,
            image: 1,
          },
          dateAction: 1,
        },
      },
    ]);
    return result;
  }

  async getAllMachinDriver(idderiver: string) {
    const machines: any[] = await this.machineUserModel
      .find({
        driverId: {
          $elemMatch: {
            uid: new Types.ObjectId(idderiver),
          },
        },
      })
      .populate({
        path: 'machineID',
        select: '-_id typeMachein type description model image kilometers ',
      })
      .select('kilometers pelack status driverId')
      .exec();

    return machines;
  }

  async getstatusDriver(item: {
    idma: string;
    iddriver: string;
    status: Activiation;
  }) {
    const machines = await this.machineUserModel.updateOne(
      {
        _id: new Types.ObjectId(item.idma),
        'driverId.uid': new Types.ObjectId(item.iddriver),
      },
      {
        $set: {
          'driverId.$[elem].status': item.status,
        },
      },
      {
        arrayFilters: [{ 'elem.uid': new Types.ObjectId(item.iddriver) }],
      },
    );

    return machines;
  }

  async getAmarMachin(user: any) {
    const fleet = await this.fleetManagerModle
      .findOne({ uid: user.sub })
      .exec();
    const counts = await this.machineUserModel.aggregate([
      {
        $match: {
          fleetmanager: fleet._id,
        },
      },
      {
        $lookup: {
          from: 'machines',
          localField: 'machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      { $unwind: '$machine' },
      {
        $group: {
          _id: {
            type: '$machine.type',
            typeMachein: '$machine.typeMachein',
            description: '$machine.description',
            model: '$machine.model',
            image: '$machine.image', // این فیلد داخل _id قرار می‌گیرد
          },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          label: {
            $concat: [
              'مدل ',
              '$_id.model',
              ' ',
              '$_id.description',
              ' ',
              '$_id.type',
              '/',
              '$_id.typeMachein',
            ],
          },
          count: 1,
          image: '$_id.image', // ✅ اصلاح این خط
        },
      },
    ]);
    return counts;
  }

  async getUnitMachines(idf: string, user: any) {
    const username = await this.userModel
      .findOne({ _id: new Types.ObjectId(user.sub) })
      .exec();
    const fleet = await this.fleetManagerModle.findOne({
      _id: new Types.ObjectId(idf),
    });
    if (!fleet) {
      throw new Error('Fleet not found for this user');
    }
    if (username.username !== fleet.centrUsername) {
      throw new Error('Fleet not found for this user');
    }
    const counts = await this.machineUserModel.aggregate([
      {
        $match: {
          fleetmanager: fleet._id,
        },
      },
      {
        $lookup: {
          from: 'machines',
          localField: 'machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      { $unwind: '$machine' },
      {
        $group: {
          _id: {
            type: '$machine.type',
            typeMachein: '$machine.typeMachein',
            description: '$machine.description',
            model: '$machine.model',
            image: '$machine.image', // این فیلد داخل _id قرار می‌گیرد
          },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          label: {
            $concat: [
              'مدل ',
              '$_id.model',
              ' ',
              '$_id.description',
              ' ',
              '$_id.type',
              '/',
              '$_id.typeMachein',
            ],
          },
          count: 1,
          image: '$_id.image', // ✅ اصلاح این خط
        },
      },
    ]);
    const machines = await this.machineUserModel
      .find({ fleetmanager: fleet._id })
      .populate({
        path: 'machineID',
        select: 'typeMachein type description model image kilometers',
      })
      .sort({ createdAt: -1 })
      .select('kilometers pelack status')
      .exec();

    return {
      counts,
      machines,
      fleet: {
        logo: fleet.logo,
        workshop: fleet.workshop,
      },
    };
  }
  async getAllReport(user: any) {
    const listAllSubUnit = await this.fleetManagerModle.find({
      $or: [
        { centrUsername: user.username },
        { uid: new Types.ObjectId(user.sub) },
      ],
    });

    let listAllMachines: any[] = [];

    for (const elementAt of listAllSubUnit) {
      for (const item of elementAt.machines) {
        const report = await this.reportMachinModle
          .find({
            machineID: item,
          })
          .populate({ path: 'machineID', select: 'pelack _id' });
        if (report) {
          listAllMachines.push(...report); // چون report آرایه است
        }
      }
    }

    return listAllMachines;
  }

  async amarReport(user: any) {
    const fleetID = await this.fleetManagerModle.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          fleetId: fleetID._id,
        },
      },
      {
        $project: {
          lastStatus: { $arrayElemAt: ['$status', -1] },
        },
      },
      {
        $facet: {
          grouped: [
            {
              $group: {
                _id: '$lastStatus.status',
                count: { $sum: 1 },
              },
            },
            {
              $sort: { count: -1 },
            },
          ],
          totalCount: [
            {
              $count: 'total',
            },
          ],
        },
      },
    ]);
    return {
      grouped: result[0].grouped,
      totalCount: result[0].totalCount[0]?.total || 0, // اگه آرایه خالی بود 0 برگردونه
    };
  }

  async getAllGaslist(user: any) {
    const moment = require('moment-jalaali');

    // ۲. فعال کردن فارسی و اعداد فارسی
    moment.loadPersian({ usePersianDigits: true });
    let result: any[] = [];
    let idm: any[] = [];
    const fleet: any = await this.fleetManagerModle
      .findOne({
        uid: new Types.ObjectId(user.sub),
      })
      .lean();
    for (const item of fleet.machines) {
      const gaslist = await this.gasModle
        .find({
          machineID: item,
        })
        .populate({ path: 'machineID', select: 'pelack _id' });
      gaslist && result.push(...gaslist);
      if (gaslist) {
        idm.push(item);
      }
    }

    const report = await this.gasModle.aggregate([
      {
        $match: {
          machineID: { $in: idm },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          value: { $sum: { $toDouble: '$gasamount' } },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // تبدیل به ماه شمسی و فارسی
    const finalReport = report.map((item) => {
      const date = moment(`${item._id.year}-${item._id.month}`, 'YYYY-M');
      return {
        label: date.format('jMMMM jYYYY'), // مثال: "مرداد ۱۴۰۳"
        value: item.value,
      };
    });
    return { result: result, report: finalReport };
  }

  async getGasMachineUnic(machinId: string) {
    const moment = require('moment-jalaali');

    moment.loadPersian({ usePersianDigits: true });
    const gaslist = await this.gasModle
      .find({
        machineID: new Types.ObjectId(machinId),
      })
      .populate({ path: 'machineID', select: 'pelack _id' });

    const report = await this.gasModle.aggregate([
      {
        $match: {
          machineID: new Types.ObjectId(machinId),
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          value: { $sum: { $toDouble: '$gasamount' } },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // تبدیل به ماه شمسی و فارسی
    const finalReport = report.map((item) => {
      const date = moment(`${item._id.year}-${item._id.month}`, 'YYYY-M');
      return {
        label: date.format('jMMMM jYYYY'), // مثال: "مرداد ۱۴۰۳"
        value: item.value,
      };
    });
    return { result: gaslist, report: finalReport };
  }
}
