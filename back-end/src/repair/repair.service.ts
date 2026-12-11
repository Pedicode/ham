import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { IRepairment } from 'src/repair/interface/repair.interface';
import { TypeRepair } from 'src/schemas/admin/type_repair.schema';
import { RequestRepair } from 'src/schemas/repair/request_repair.schema';
import {
  EquepmentResponse,
  IRequestRepair,
  RepairRequest,
} from './interface/request_repair.interface';
import { Driver } from 'src/schemas/users/driver.schema';
import { LCKeep } from 'src/schemas/learning/LCKeeper.schema';
import { LCSolveProblem } from 'src/schemas/learning/lCSolveProblem.schema';
import { IAddMAchineFile } from 'src/driver/interface/add_machine.interface';
import { FleetManager } from 'src/schemas/users/fleetmanager.schema';
import { MachineUser } from 'src/schemas/machine/user.machine.schema';
import { Activiation, RepairEnumStatus, Roles } from 'src/constanse/enums';
import { CarWash } from 'src/schemas/machine/car_wash.shcema';
import { ChangeOil } from 'src/schemas/machine/change_oil.schema';
import { User } from 'src/schemas/users/users.schema';
import { Repair } from './entities/repair.entity';
import { Repairmanager } from 'src/schemas/users/repairmanager.schema';

@Injectable()
export class RepairService {
  constructor(
    @InjectModel(RequestRepair.name)
    private readonly requestRepairModel: Model<RequestRepair>,
    @InjectModel(TypeRepair.name)
    private readonly TypeRepairModel: Model<TypeRepair>,
    @InjectModel(Driver.name)
    private readonly driverModel: Model<Driver>,
    private eventEmitter: EventEmitter2,
    @InjectModel(LCKeep.name)
    private readonly lCKeepModel: Model<LCKeep>,
    @InjectModel(LCSolveProblem.name)
    private readonly lCSolveProblemModel: Model<LCSolveProblem>,
    @InjectModel(FleetManager.name)
    private readonly fleetManagerModle: Model<FleetManager>,
    @InjectModel(MachineUser.name)
    private readonly machinUseModle: Model<MachineUser>,
    @InjectModel(CarWash.name)
    private readonly carwashModel: Model<CarWash>,
    @InjectModel(ChangeOil.name)
    private readonly chaingeOilModel: Model<ChangeOil>,
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
    @InjectModel(Repairmanager.name)
    private readonly RepairmanagerModel: Model<Repairmanager>,
  ) {}

  @OnEvent('request.repair.created')
  async requestRepair(data: IRepairment) {
    const request = await this.requestRepairModel.create(data);
    request.save();

    if (request.repairManagerId) {
      const not = {
        userId: request.repairManagerId,
        message: 'refetch_request',
      };
      const message = {
        userId: request.repairManagerId,
        message: 'شما درخواست تعمیر دارید',
      };
      this.eventEmitter.emit('not.message.created', not);
      this.eventEmitter.emit('message.created', message);
    } else if (request.fleetId) {
      const dirver = await this.driverModel
        .findOne({ _id: request.driverId })
        .exec();
      const not = {
        userId: request.fleetId,
        message: 'refetch_request',
      };
      const message = {
        userId: request.fleetId,
        message: `اقای ${dirver.name} درخواست تعمیر دارد`,
      };
      this.eventEmitter.emit('not.message.created', not);
      this.eventEmitter.emit('message.created', message);
    }
  }

  async getRepairItems() {
    return await this.TypeRepairModel.find().select('_id name subType').exec();
  }

  async addRepairItem(items: RepairRequest) {
    const initialRequest = await this.requestRepairModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(items.idr),
        'requestRepairList._id': new Types.ObjectId(items.idrequestItem),
      },
      {
        $push: {
          'requestRepairList.$.repairment': {
            title: items.title,
            description: items.description,
            feeRepairman: items.feeRepairman,
            finalfee: items.feeRepairman,
            media: items.media,
            startAt: items.startAt,
            endAt: items.endAt,
          },
        },
      },
    );
    return initialRequest;
  }

  async updateRepairItem(
    items: { idr: string; idrequestItem: string; idReparment: string },
    updateFields: any,
    media: any,
  ) {
    const updatedRequest = await this.requestRepairModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(items.idr),
        'requestRepairList._id': new Types.ObjectId(items.idrequestItem),
        'requestRepairList.repairment._id': new Types.ObjectId(
          items.idReparment,
        ),
      },
      {
        $set: updateFields,
        ...(media.length > 0 && {
          $push: {
            'requestRepairList.$[outer].repairment.$[elem].media': {
              $each: media, // Use $each to add multiple media items
            },
          },
        }),
      },
      {
        arrayFilters: [
          { 'outer._id': new Types.ObjectId(items.idrequestItem) },
          { 'elem._id': new Types.ObjectId(items.idReparment) },
        ],
      },
    );
    return updatedRequest;
  }

  async addEquepment(items: EquepmentResponse) {
    const initialRequest = await this.requestRepairModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(items.idr),
        'requestRepairList._id': new Types.ObjectId(items.idrequestItem),
      },
      {
        $push: {
          'requestRepairList.$.equepmentList': {
            name: items.name,
            description: items.description,
            orginalfee: items.orginalfee,
            finalfee: items.finalfee,
            media: items.media,
            type: items.type,
          },
        },
      },
    );
    return initialRequest;
  }

  async updateEquempment(
    items: { idr: string; idrequestItem: string; idReparment: string },
    updateFields: any,
    media: any,
  ) {
    const updatedRequest = await this.requestRepairModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(items.idr),
        'requestRepairList._id': new Types.ObjectId(items.idrequestItem),
        'requestRepairList.equepmentList._id': new Types.ObjectId(
          items.idReparment,
        ),
      },
      {
        $set: updateFields,
        ...(media.length > 0 && {
          $push: {
            'requestRepairList.$[outer].equepmentList.$[elem].media': {
              $each: media, // Use $each to add multiple media items
            },
          },
        }),
      },
      {
        arrayFilters: [
          { 'outer._id': new Types.ObjectId(items.idrequestItem) },
          { 'elem._id': new Types.ObjectId(items.idReparment) },
        ],
      },
    );
    return updatedRequest;
  }

  async actionImage(item: any) {
    switch (item.action) {
      case 'edit':
        if (item.nametabel === 'repairment') {
          const result = await this.requestRepairModel.updateOne(
            {
              _id: new Types.ObjectId(item.idr),
              'requestRepairList._id': new Types.ObjectId(item.idRequestList),
            },
            {
              $set: {
                'requestRepairList.$[list].repairment.$[repair].media.$[media].description':
                  item.description,
              },
            },
            {
              arrayFilters: [
                { 'list._id': new Types.ObjectId(item.idRequestList) },
                { 'repair._id': new Types.ObjectId(item.idITable) },
                { 'media._id': new Types.ObjectId(item.idImage) },
              ],
            },
          );
        } else if (item.nametabel === 'considering') {
          const result = await this.requestRepairModel.updateOne(
            {
              _id: new Types.ObjectId(item.idr),
              'requestRepairList._id': new Types.ObjectId(item.idRequestList),
            },
            {
              $set: {
                'requestRepairList.$[list].considering.$[consider].media.$[media].description':
                  item.description,
              },
            },
            {
              arrayFilters: [
                { 'list._id': new Types.ObjectId(item.idRequestList) },
                { 'consider._id': new Types.ObjectId(item.idITable) },
                { 'media._id': new Types.ObjectId(item.idImage) },
              ],
            },
          );
        }
        break;
      case 'delete':
        if (item.nametabel === 'repairment') {
          const result = await this.requestRepairModel.updateOne(
            {
              _id: new Types.ObjectId(item.idr),
              'requestRepairList._id': new Types.ObjectId(item.idRequestList),
              'requestRepairList.repairment._id': new Types.ObjectId(
                item.idITable,
              ),
            },
            {
              $pull: {
                'requestRepairList.$[list].repairment.$[repair].media': {
                  _id: new Types.ObjectId(item.idImage),
                },
              },
            },
            {
              arrayFilters: [
                { 'list._id': new Types.ObjectId(item.idRequestList) },
                { 'repair._id': new Types.ObjectId(item.idITable) },
              ],
            },
          );
        } else if (item.nametabel === 'considering') {
          const result = await this.requestRepairModel.updateOne(
            {
              _id: new Types.ObjectId(item.idr),
              'requestRepairList._id': new Types.ObjectId(item.idRequestList),
              'requestRepairList.considering._id': new Types.ObjectId(
                item.idITable,
              ),
            },
            {
              $pull: {
                'requestRepairList.$[list].considering.$[consider].media': {
                  _id: new Types.ObjectId(item.idImage),
                },
              },
            },
            {
              arrayFilters: [
                { 'list._id': new Types.ObjectId(item.idRequestList) },
                { 'consider._id': new Types.ObjectId(item.idITable) },
              ],
            },
          );
        } else if (item.nametabel === 'equepmentList') {
          const result = await this.requestRepairModel.updateOne(
            {
              _id: new Types.ObjectId(item.idr),
              'requestRepairList._id': new Types.ObjectId(item.idRequestList),
              'requestRepairList.equepmentList._id': new Types.ObjectId(
                item.idITable,
              ),
            },
            {
              $pull: {
                'requestRepairList.$[list].equepmentList.$[equepment].media': {
                  _id: new Types.ObjectId(item.idImage),
                },
              },
            },
            {
              arrayFilters: [
                { 'list._id': new Types.ObjectId(item.idRequestList) },
                { 'equepment._id': new Types.ObjectId(item.idITable) },
              ],
            },
          );
        }
        break;
      default:
        break;
    }

    return { action: 'done' };
  }

  async lCKeep() {
    return await this.lCKeepModel.find({});
  }

  async lCSolve() {
    return await this.lCSolveProblemModel.find({});
  }

  async addMachineByOther(machineFiled: IAddMAchineFile) {
    let data: any;

    const driveID: { uid: string }[] = await Promise.all(
      machineFiled.driverId.map(async (item) => {
        const driver = await this.driverModel.findOne({ _id: item.uid }).exec();
        return { uid: driver.uid.toString() };
      }),
    );

    data = {
      machineID: machineFiled.machineID,
      uidCreate: machineFiled.uidCreate,
      pelack: machineFiled.pelack,
      pelacksys: `${machineFiled.pelack.join('')}`,
      description: machineFiled.description,
      owner: machineFiled.owner,
      kilometers: machineFiled.kilometers,
      driverId: driveID,
    };

    if (machineFiled.fleetmanager)
      data.fleetmanager = machineFiled.fleetmanager;
    const machine = await this.machinUseModle.create(data);
    machine.save();
    machineFiled.driverId.map(async (item) => {
      await this.fleetManagerModle
        .findByIdAndUpdate(
          machine.fleetmanager,
          {
            $addToSet: {
              drivers: item.uid,
              machines: machine._id,
            },
          }, // Add the driver only if not already present
          // Return the updated document
        )
        .exec();
    });
    return {
      message: 'success',
      description: 'success',
      statusCode: HttpStatus.CREATED,
    };
  }

  async registerRequestRepair(data: IRequestRepair, uids: string) {
    //change user id when sub user is exist
    let uid = uids;
    const isuserInSub = await this.userModel
      .findOne({ _id: new Types.ObjectId(uid) })
      .exec();
    if (isuserInSub.role === Roles.EMPLOYMENT) {
      const getUidFleep = await this.userModel
        .aggregate([
          {
            $match: { 'accessUsers.mobile': isuserInSub.mobile },
          },
          {
            $project: {
              accessMenu: {
                $filter: {
                  input: '$accessUsers',
                  as: 'item',
                  cond: { $eq: ['$$item.mobile', isuserInSub.mobile] },
                },
              },
            },
          },
          {
            $project: {
              accessMenu: { $arrayElemAt: ['$accessMenu.accessmenu', 0] },
              ـ_id: 1,
            },
          },
        ])
        .exec();
      const permission =
        getUidFleep[0] &&
        getUidFleep[0].accessMenu &&
        getUidFleep[0].accessMenu.some((item: any) => item === 'accepr');
      if (!permission)
        throw new HttpException(
          {
            message: 'شما مجوز دسترسی به این سرویس را ندارید',
            description: 'username is not correct',
            statusCode: HttpStatus.NOT_ACCEPTABLE,
          },
          HttpStatus.NOT_ACCEPTABLE,
        );
      uid = getUidFleep[0]._id.toString();
      const repairManagerId = await this.RepairmanagerModel.findOne({
        uid: getUidFleep[0]._id,
      });
      data.repairManagerId = repairManagerId._id;
    }
    //change user id when sub user is exist

    const machine: MachineUser = await this.machinUseModle.findOne({
      _id: data.machineID,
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
    const driver = await this.driverModel
      .findOne({ uid: machine.driverId[0].uid })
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

    if (machine.fleetmanager) {
      data.fleetId = machine.fleetmanager;
      data = {
        ...data,
        status: [
          ...(data.status || []),
          {
            status: RepairEnumStatus.ACCEPT_REPAIR_CHEKING,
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
            status: RepairEnumStatus.ACCEPT_REPAIR_CHEKING,
            uidRequest: new Types.ObjectId(uid),
          },
        ],
      };
    }
    data = { ...data, driverId: driver._id };
    data = { ...data, uidRequest: new Types.ObjectId(uid) };
    const result = this.eventEmitter.emit('request.repair.created', data);
    return result;
  }

  async getDetailMachin(idmachin: string) {
    const machin = await this.machinUseModle
      .findOne({ _id: new Types.ObjectId(idmachin) })
      .select('pelack kilometers _id driverId ')
      .exec();

    let drivers: { name: string; imageprofile: string }[] = [];
    if (machin?.driverId?.length) {
      drivers = await Promise.all(
        machin.driverId.map(async (item) => {
          const driver = await this.driverModel
            .findOne({ uid: item.uid })
            .lean();
          return {
            imageprofile: driver?.imageprofile ?? '',
            name: driver?.name ?? '',
          };
        }),
      );
    }
    const carwash = await this.carwashModel
      .find({
        machineID: new Types.ObjectId(idmachin),
      })
      .select('operations')
      .sort({ createdAt: -1 });
    const chaingeOil = await this.chaingeOilModel
      .find({
        machineID: new Types.ObjectId(idmachin),
        'operations.status': Activiation.FINISH,
      })
      .select('operations')
      .sort({ createdAt: -1 });

    const request = await this.requestRepairModel
      .find({
        machineID: new Types.ObjectId(idmachin),
      })
      .populate({ path: 'repairManagerId', select: 'workshop logo' })
      .sort({ createdAt: -1 });
    return {
      machine: machin,
      drivers,
      carwash,
      chaingeOil,
      request,
    };
  }

  async getAllertChaing(idmachin: string) {
    const result = await this.chaingeOilModel
      .findOne({
        machineID: new Types.ObjectId(idmachin),
        'operations.status': 'finish',
      })
      .select('operations');
    return result;
  }
}
