import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { Technician } from 'src/schemas/users/technician.schema';
import { CreateTechnicianDto } from './dto/add_use.dto';
import { Repairmanager } from 'src/schemas/users/repairmanager.schema';
import { Activiation, BeforAfter } from 'src/constanse/enums';
import { RequestRepair } from 'src/schemas/repair/request_repair.schema';
import { IConsidering } from 'src/repair/interface/repair.interface';
import {
  IFinishedInitialRequestTech,
  IFinishedRepairingItemTech,
} from 'src/repair/interface/request_repair.interface';
import { User } from 'src/schemas/users/users.schema';
import { ICarwash, IUpadateCarwash } from './interface/carwash.i';
import { MachineUser } from 'src/schemas/machine/user.machine.schema';
import { CarWash } from 'src/schemas/machine/car_wash.shcema';
import { getReadableDuration } from 'src/util/convert';
import { IChangeOil } from './interface/change_oil';
import { ChangeOil } from 'src/schemas/machine/change_oil.schema';

@Injectable()
export class TechnecianService {
  constructor(
    @InjectModel(Technician.name)
    private readonly technecianModel: Model<Technician>,
    @InjectModel(MachineUser.name)
    private readonly machineUserModle: Model<MachineUser>,
    @InjectModel(CarWash.name)
    private readonly carWashModel: Model<CarWash>,
    @InjectModel(ChangeOil.name)
    private readonly changeOilModel: Model<ChangeOil>,
    @InjectModel(Repairmanager.name)
    private readonly repairmanagerModel: Model<Repairmanager>,
    @InjectModel(RequestRepair.name)
    private readonly requestRepairModel: Model<RequestRepair>,
    @InjectModel(User.name)
    private readonly userModel: Model<User>,

    private eventEmitter: EventEmitter2,
  ) {}

  @OnEvent('user.technecian.created')
  async createTech(user: CreateTechnicianDto) {
    if (user.centrUsername) {
      const account = await this.userModel.findOne({
        _id: new Types.ObjectId(user.centrUsername),
      });
      const repairment = await this.repairmanagerModel.findOne({
        uid: new Types.ObjectId(account._id),
      });

      user['wirkshos'] = [
        {
          idw: repairment._id,
          status: Activiation.ACTIVE,
        },
      ];
      const tech = await this.technecianModel.create(user);
      tech.save();
      const updateRepairManager = await this.repairmanagerModel.updateOne(
        {
          _id: repairment._id,
        },
        {
          $push: {
            technecian: { idt: tech._id, status: Activiation.ACTIVE },
          },
        },
      );
    } else {
      const tech = await this.technecianModel.create(user);
      tech.save();
    }
  }
  async addWorkshop(idw: string, user: any) {
    const technecian = await this.technecianModel.findOne({ uid: user.sub });

    const technicianAddWork = await this.technecianModel.findOneAndUpdate(
      { _id: technecian._id },
      {
        $push: { wirkshos: { idw: new Types.ObjectId(idw) } },
      },
    );
    const techData = {
      idt: technecian._id,
    };

    const addTech = await this.repairmanagerModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(idw),
      },
      {
        $push: { technecian: techData },
      },
    );
    return addTech;
  }

  async showListWorkshop(user) {
    const technecian = await this.technecianModel.aggregate([
      {
        $match: {
          uid: new Types.ObjectId(user.sub),
        },
      },
      {
        $unwind: '$wirkshos',
      },
      {
        $match: { 'wirkshos.status': Activiation.ACTIVE },
      },
      {
        $lookup: {
          from: 'repairmanagers', // Ensure this matches the exact collection name
          localField: 'wirkshos.idw', // Field in requestRepairModel
          foreignField: '_id', // Field in technicians
          as: 'wirkshosDetails', // Output array
        },
      },
      {
        $unwind: {
          path: '$wirkshosDetails',
          preserveNullAndEmptyArrays: true, // Keep docs even if no match
        },
      },
      {
        $project: {
          wirkshosDetails: {
            _id: 1,
            workshop: 1,
            logo: 1,
          },
        },
      },
      {
        $replaceRoot: {
          newRoot: '$wirkshosDetails',
        },
      },
    ]);
    return technecian;
  }

  async checkup(user) {
    const technecian = await this.technecianModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    if (!technecian)
      throw new HttpException(
        {
          message: 'شما مجوز دسترسی به این سرویس را ندارید',
          description: 'You do not have permission to access this service',
          statusCode: HttpStatus.FORBIDDEN,
        },
        HttpStatus.FORBIDDEN,
      );

    const request = await this.requestRepairModel.aggregate([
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
        $lookup: {
          from: 'machineusers', // Collection for machine users
          localField: 'machineID',
          foreignField: '_id',
          as: 'machineDetails',
        },
      },
      {
        $unwind: {
          path: '$machineDetails',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $lookup: {
          from: 'machines', // Collection for machines
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $lookup: {
          from: 'repairmanagers', // Collection for repair managers
          localField: 'repairManagerId',
          foreignField: '_id',
          as: 'repairManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$repairManagerDetails',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $addFields: {
          request: {
            $filter: {
              input: '$requestRepairList', // Filter through requestRepairList
              as: 'item',
              cond: {
                $and: [
                  {
                    $eq: ['$$item.statusReapirmanager', 'initial_considering'],
                  }, // Ensure status is "initial_considering"
                  {
                    $anyElementTrue: {
                      $map: {
                        input: '$$item.uidTechnician', // Loop through technicians
                        as: 'technician',
                        in: { $eq: ['$$technician.idt', technecian._id] }, // Match technician ID
                      },
                    },
                  },
                ],
              },
            },
          },
        },
      },
      {
        $match: {
          request: { $ne: [] }, // Ensure there is at least one matching request
        },
      },
      {
        $project: {
          request: {
            _id: 1,
            name: 1,
            description: 1,
            considering: 1,
            statusReapirmanager: 1,
          },
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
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
        },
      },
    ]);

    return request;
  }

  async addInitailRequest(items: IConsidering, user: any) {
    const initialRequest = await this.requestRepairModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(items.idr),
        'requestRepairList._id': new Types.ObjectId(items.idrequestItem),
      },
      {
        $push: {
          'requestRepairList.$.considering': {
            title: items.title,
            description: items.description,
            feeRepairman: items.feeRepairman,
            finalfee: items.feeRepairman,
            media: items.media,
          },
        },
      },
      // Return the updated document
    );
    const technecian = await this.technecianModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    const request = await this.requestRepairModel.aggregate([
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
          'requestRepairList.uidTechnician.idt': technecian._id, // Ensure matching technician's ID
          'requestRepairList._id': new Types.ObjectId(items.idrequestItem), // Match the requestRepairList._id to the provided ID
        },
      },
      {
        $lookup: {
          from: 'machineusers', // نام مجموعه برای کاربران ماشین
          localField: 'machineID',
          foreignField: '_id',
          as: 'machineDetails',
        },
      },
      {
        $unwind: {
          path: '$machineDetails',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
        },
      },
      {
        $lookup: {
          from: 'machines', // نام مجموعه برای ماشین‌ها
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
        },
      },
      {
        $lookup: {
          from: 'repairmanagers', // نام مجموعه برای مدیران تعمیر
          localField: 'repairManagerId',
          foreignField: '_id',
          as: 'repairManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$repairManagerDetails',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
        },
      },
      {
        $addFields: {
          request: {
            $filter: {
              input: '$requestRepairList',
              as: 'item',
              cond: {
                $anyElementTrue: {
                  $map: {
                    input: '$$item.uidTechnician',
                    as: 'technician',
                    in: { $eq: ['$$technician.idt', technecian._id] },
                  },
                },
              },
            },
          },
        },
      },
      {
        $project: {
          request: {
            _id: 1,
            name: 1,
            description: 1,
            // userRequest: 1,
            // status: 1,
            considering: 1,
            // equepmentList: 1,
            // repairment: 1,
            // createdAt: 1,
            statusReapirmanager: 1,
          },
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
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
        },
      },
    ]);
    return request[0];
  }

  async finishInitialRequest(items: IFinishedInitialRequestTech, user: any) {
    items.idItem.forEach(async (element) => {
      const initialRequest = await this.requestRepairModel.findOneAndUpdate(
        {
          _id: new Types.ObjectId(items.idrequest),
          'requestRepairList._id': new Types.ObjectId(element),
        },
        {
          'requestRepairList.$.statusReapirmanager':
            Activiation.FINISHED_INITIAL_CONSIDERING,
        },
        // Return the updated document
      );
    });
    const request = await this.requestRepairModel.findOne({
      _id: new Types.ObjectId(items.idrequest),
    });
    const technecian = await this.technecianModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    const not = {
      userId: request.repairManagerId,
      message: 'refetch_finishedCehecup',
    };
    const message = {
      userId: request.repairManagerId,
      message: `تکنسین ${technecian.filed} ${technecian.name}  اعلان پایان چکاپ اولیه را داد`,
    };
    this.eventEmitter.emit('not.message.created', not);
    this.eventEmitter.emit('message.created', message);
    return { success: true };
  }

  async getCartableAmar(user: any) {
    const technecian = await this.technecianModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });

    const request1 = await this.requestRepairModel.aggregate([
      {
        $addFields: {
          request: {
            $filter: {
              input: '$requestRepairList', // Filter through requestRepairList
              as: 'item',
              cond: {
                $and: [
                  {
                    $eq: ['$$item.statusReapirmanager', 'initial_considering'],
                  }, // Ensure status is "initial_considering"
                  {
                    $anyElementTrue: {
                      $map: {
                        input: '$$item.uidTechnician', // Loop through technicians
                        as: 'technician',
                        in: { $eq: ['$$technician.idt', technecian._id] }, // Match technician ID
                      },
                    },
                  },
                ],
              },
            },
          },
        },
      },
      {
        $match: {
          request: { $ne: [] }, // Ensure there is at least one matching request
        },
      },

      {
        $project: {
          request: {
            _id: 1,
          },
        },
      },
    ]);

    const request2 = await this.requestRepairModel.aggregate([
      {
        $addFields: {
          request: {
            $filter: {
              input: '$requestRepairList', // Filter through requestRepairList
              as: 'item',
              cond: {
                $and: [
                  {
                    $eq: [
                      '$$item.statusReapirmanager',
                      Activiation.FINISHED_REPAIRING,
                    ],
                  }, // Ensure status is "initial_considering"
                  {
                    $anyElementTrue: {
                      $map: {
                        input: '$$item.uidTechnician', // Loop through technicians
                        as: 'technician',
                        in: { $eq: ['$$technician.idt', technecian._id] }, // Match technician ID
                      },
                    },
                  },
                ],
              },
            },
          },
        },
      },
      {
        $match: {
          request: { $ne: [] }, // Ensure there is at least one matching request
        },
      },

      {
        $project: {
          request: {
            _id: 1,
          },
        },
      },
    ]);

    const request3 = await this.requestRepairModel.aggregate([
      {
        $addFields: {
          requestRepairList: {
            $filter: {
              input: '$requestRepairList', // Filter the requestRepairList array
              as: 'item',
              cond: {
                $and: [
                  // Condition for technician
                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.uidTechnician',
                        as: 'technician',
                        in: {
                          $eq: [
                            '$$technician.idt',
                            new Types.ObjectId(technecian._id),
                          ],
                        },
                      },
                    },
                  },
                  // Condition for considering.status being all active
                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.considering',
                        as: 'consider',
                        in: {
                          $eq: ['$$consider.status', 'active'],
                        },
                      },
                    },
                  },
                  {
                    $eq: ['$$item.statusReapirmanager', 'repairing'],
                  },
                ],
              },
            },
          },
        },
      },
      {
        $match: {
          'requestRepairList.0': { $exists: true }, // Ensure at least one item matches
        },
      },

      {
        $project: {
          request: {
            _id: 1,
          },
        },
      },
    ]);

    return {
      initial: request1.length,
      finishedInitial: request2.length,
      repairing: request3.length,
    };
  }

  async repairing(user) {
    const technecian = await this.technecianModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    if (!technecian)
      throw new HttpException(
        {
          message: 'شما مجوز دسترسی به این سرویس را ندارید',
          description: 'You do not have permission to access this service',
          statusCode: HttpStatus.FORBIDDEN,
        },
        HttpStatus.FORBIDDEN,
      );

    const request = await this.requestRepairModel.aggregate([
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
        $lookup: {
          from: 'machineusers', // Collection for machine users
          localField: 'machineID',
          foreignField: '_id',
          as: 'machineDetails',
        },
      },
      {
        $unwind: {
          path: '$machineDetails',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $lookup: {
          from: 'machines', // Collection for machines
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $lookup: {
          from: 'repairmanagers', // Collection for repair managers
          localField: 'repairManagerId',
          foreignField: '_id',
          as: 'repairManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$repairManagerDetails',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $addFields: {
          requestRepairList: {
            $filter: {
              input: '$requestRepairList', // Filter the requestRepairList array
              as: 'item',
              cond: {
                $and: [
                  // Condition for technician
                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.uidTechnician',
                        as: 'technician',
                        in: {
                          $eq: [
                            '$$technician.idt',
                            new Types.ObjectId(technecian._id),
                          ],
                        },
                      },
                    },
                  },
                  // Condition for considering.status being all active
                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.considering',
                        as: 'consider',
                        in: {
                          $eq: ['$$consider.status', 'active'],
                        },
                      },
                    },
                  },
                  {
                    $ne: ['$$item.statusReapirmanager', 'finished_repairing'],
                  },
                  {
                    $eq: ['$$item.status', 'active'],
                  },
                ],
              },
            },
          },
        },
      },
      {
        $match: {
          'requestRepairList.0': { $exists: true }, // Ensure at least one item matches
        },
      },
      {
        $project: {
          _id: 1,
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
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
        },
      },
    ]);

    return request;
  }

  async getOneRepairing(idr: string, user: any) {
    const technecian = await this.technecianModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    if (!technecian)
      throw new HttpException(
        {
          message: 'شما مجوز دسترسی به این سرویس را ندارید',
          description: 'You do not have permission to access this service',
          statusCode: HttpStatus.FORBIDDEN,
        },
        HttpStatus.FORBIDDEN,
      );
    const request = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idr),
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
        $lookup: {
          from: 'machineusers', // Collection for machine users
          localField: 'machineID',
          foreignField: '_id',
          as: 'machineDetails',
        },
      },
      {
        $unwind: {
          path: '$machineDetails',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $lookup: {
          from: 'machines', // Collection for machines
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $lookup: {
          from: 'repairmanagers', // Collection for repair managers
          localField: 'repairManagerId',
          foreignField: '_id',
          as: 'repairManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$repairManagerDetails',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $addFields: {
          requestRepairList: {
            $filter: {
              input: '$requestRepairList', // Filter the requestRepairList array
              as: 'item',
              cond: {
                $and: [
                  // Condition for technician

                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.uidTechnician',
                        as: 'technician',
                        in: {
                          $eq: [
                            '$$technician.idt',
                            new Types.ObjectId(technecian._id),
                          ],
                        },
                      },
                    },
                  },
                  // Condition for considering.status being all active
                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.considering',
                        as: 'consider',
                        in: {
                          $eq: ['$$consider.status', 'active'],
                        },
                      },
                    },
                  },
                  {
                    $ne: ['$$item.statusReapirmanager', 'finished_repairing'],
                  },
                  {
                    $eq: ['$$item.status', 'active'],
                  },
                ],
              },
            },
          },
        },
      },
      {
        $match: {
          'requestRepairList.0': { $exists: true }, // Ensure at least one item matches
        },
      },
      {
        $project: {
          _id: 1,
          requestRepairList: {
            _id: 1,
            name: 1,
            description: 1,
            considering: 1,
            statusReapirmanager: 1,
            equepmentList: {
              _id: 1,
              name: 1,
              description: 1,
              type: 1,
              orginalfee: 1,
              media: 1,
              createdAt: 1,
            },
            repairment: {
              _id: 1,
              title: 1,
              description: 1,
              media: 1,
              createdAt: 1,
              feeRepairman: 1,
              startAt: 1,
              endAt: 1,
            },
          },
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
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
        },
      },
    ]);

    return request[0];
  }

  async finishRepairingItem(items: IFinishedRepairingItemTech, user: any) {
    const technecian = await this.technecianModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    const repair = await this.requestRepairModel.findOne({
      _id: new Types.ObjectId(items.idrequest),
    });
    const initialRequest = await this.requestRepairModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(items.idrequest),
        'requestRepairList._id': new Types.ObjectId(items.requestListID),
      },
      {
        'requestRepairList.$.statusReapirmanager':
          Activiation.FINISHED_REPAIRING,
      },
      // Return the updated document
    );
    const request = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(items.idrequest),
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
        $addFields: {
          requestRepairList: {
            $filter: {
              input: '$requestRepairList', // Filter the requestRepairList array
              as: 'item',
              cond: {
                $and: [
                  // Condition for technician

                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.uidTechnician',
                        as: 'technician',
                        in: {
                          $eq: [
                            '$$technician.idt',
                            new Types.ObjectId(technecian._id),
                          ],
                        },
                      },
                    },
                  },
                  // Condition for considering.status being all active
                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.considering',
                        as: 'consider',
                        in: {
                          $eq: ['$$consider.status', 'active'],
                        },
                      },
                    },
                  },
                  {
                    $eq: [
                      '$$item.statusReapirmanager',
                      'finished_initial_considering',
                    ],
                  },
                ],
              },
            },
          },
        },
      },
      {
        $match: {
          'requestRepairList.0': { $exists: true }, // Ensure at least one item matches
        },
      },
      {
        $project: {
          _id: 1,
          repairManagerId: 1,
        },
      },
    ]);
    if (request.length == 0) {
      const not = {
        userId: repair.repairManagerId,
        message: 'refetch_repairing',
      };
      const message = {
        userId: repair.repairManagerId,
        message: `تکنسین ${technecian.filed} ${technecian.name}  اعلان پایان تعمیر داد`,
      };
      this.eventEmitter.emit('not.message.created', not);
      this.eventEmitter.emit('message.created', message);
    }
    return { success: true };
  }

  async repaired(user) {
    const technecian = await this.technecianModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    if (!technecian)
      throw new HttpException(
        {
          message: 'شما مجوز دسترسی به این سرویس را ندارید',
          description: 'You do not have permission to access this service',
          statusCode: HttpStatus.FORBIDDEN,
        },
        HttpStatus.FORBIDDEN,
      );

    const request = await this.requestRepairModel.aggregate([
      {
        $lookup: {
          from: 'machineusers', // Collection for machine users
          localField: 'machineID',
          foreignField: '_id',
          as: 'machineDetails',
        },
      },
      {
        $unwind: {
          path: '$machineDetails',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $lookup: {
          from: 'machines', // Collection for machines
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $lookup: {
          from: 'repairmanagers', // Collection for repair managers
          localField: 'repairManagerId',
          foreignField: '_id',
          as: 'repairManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$repairManagerDetails',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $addFields: {
          requestRepairList: {
            $filter: {
              input: '$requestRepairList', // Filter the requestRepairList array
              as: 'item',
              cond: {
                $and: [
                  // Condition for technician
                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.uidTechnician',
                        as: 'technician',
                        in: {
                          $eq: [
                            '$$technician.idt',
                            new Types.ObjectId(technecian._id),
                          ],
                        },
                      },
                    },
                  },
                  // Condition for considering.status being all active
                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.considering',
                        as: 'consider',
                        in: {
                          $eq: ['$$consider.status', 'active'],
                        },
                      },
                    },
                  },
                  {
                    $eq: ['$$item.statusReapirmanager', 'finished_repairing'],
                  },
                  {
                    $eq: ['$$item.status', 'active'],
                  },
                ],
              },
            },
          },
        },
      },
      {
        $match: {
          'requestRepairList.0': { $exists: true }, // Ensure at least one item matches
        },
      },
      {
        $project: {
          _id: 1,
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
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
        },
      },
    ]);

    return request;
  }

  async getOneRepaired(idr: string, user: any) {
    const technecian = await this.technecianModel.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    if (!technecian)
      throw new HttpException(
        {
          message: 'شما مجوز دسترسی به این سرویس را ندارید',
          description: 'You do not have permission to access this service',
          statusCode: HttpStatus.FORBIDDEN,
        },
        HttpStatus.FORBIDDEN,
      );
    const request = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idr),
        },
      },
      {
        $lookup: {
          from: 'machineusers', // Collection for machine users
          localField: 'machineID',
          foreignField: '_id',
          as: 'machineDetails',
        },
      },
      {
        $unwind: {
          path: '$machineDetails',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $lookup: {
          from: 'machines', // Collection for machines
          localField: 'machineDetails.machineID',
          foreignField: '_id',
          as: 'machine',
        },
      },
      {
        $unwind: {
          path: '$machine',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $lookup: {
          from: 'repairmanagers', // Collection for repair managers
          localField: 'repairManagerId',
          foreignField: '_id',
          as: 'repairManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$repairManagerDetails',
          preserveNullAndEmptyArrays: true, // Allow null if no match
        },
      },
      {
        $addFields: {
          requestRepairList: {
            $filter: {
              input: '$requestRepairList', // Filter the requestRepairList array
              as: 'item',
              cond: {
                $and: [
                  // Condition for technician
                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.uidTechnician',
                        as: 'technician',
                        in: {
                          $eq: [
                            '$$technician.idt',
                            new Types.ObjectId(technecian._id),
                          ],
                        },
                      },
                    },
                  },
                  // Condition for considering.status being all active
                  {
                    $allElementsTrue: {
                      $map: {
                        input: '$$item.considering',
                        as: 'consider',
                        in: {
                          $eq: ['$$consider.status', 'active'],
                        },
                      },
                    },
                  },
                  {
                    $eq: ['$$item.statusReapirmanager', 'finished_repairing'],
                  },
                  {
                    $eq: ['$$item.status', 'active'],
                  },
                ],
              },
            },
          },
        },
      },
      {
        $match: {
          'requestRepairList.0': { $exists: true }, // Ensure at least one item matches
        },
      },
      {
        $project: {
          _id: 1,
          repairManagerId: 1,
          requestRepairList: {
            _id: 1,
            name: 1,
            description: 1,
            considering: 1,
            statusReapirmanager: 1,
            equepmentList: {
              _id: 1,
              name: 1,
              description: 1,
              type: 1,
              orginalfee: 1,
              media: 1,
              createdAt: 1,
            },
            repairment: {
              _id: 1,
              title: 1,
              description: 1,
              media: 1,
              createdAt: 1,
              feeRepairman: 1,
              startAt: 1,
              endAt: 1,
            },
          },
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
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
        },
      },
    ]);

    return request[0];
  }
  async addRepairItem(items: ICarwash, user: any) {
    const machin = await this.machineUserModle.findOne({
      pelacksys: items.pelack,
    });

    if (!machin)
      throw new HttpException(
        {
          message: 'همچنین پلاکی ثبت نشده است',
          description: 'Custom description here',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    const existInCarwash = await this.carWashModel.findOne({
      machineID: machin,
    });

    const operations = [
      {
        befor: BeforAfter.BEFOR,
        beformedia: items.media,
      },
    ];
    if (existInCarwash) {
      const isAlreadyAdded = existInCarwash.repairManagerId.some(
        (id) => id.toString() === items.repairManagerId,
      );
      if (!isAlreadyAdded) {
        const updateCarwash = await this.carWashModel.updateOne(
          {
            _id: existInCarwash._id,
          },
          {
            $push: {
              operations: operations,
            },
            $addToSet: {
              repairManagerId: new mongoose.Types.ObjectId(
                items.repairManagerId,
              ), // ensure uniqueness
            },
          },
        );
        return updateCarwash;
      } else {
        const updateCarwash = await this.carWashModel.updateOne(
          {
            _id: existInCarwash._id,
          },
          {
            $push: {
              operations: operations,
            },
          },
        );
        return updateCarwash;
      }
    } else {
      const data = {
        uidTech: user.sub,
        machineID: machin._id,
        fleetmanager: machin.fleetmanager,
        repairManagerId: [items.repairManagerId],
        operations,
      };
      const carwash = await this.carWashModel.create(data);
      carwash.save();
      return carwash;
    }
  }
  async getOneOperationWithDoingStatus(type: string, user: any) {
    const result = await this.carWashModel
      .aggregate([
        {
          $match: { uidTech: new mongoose.Types.ObjectId(user.sub) },
        },
        {
          $project: {
            machineID: 1,
            createdAt: 1,
            operations: {
              $filter: {
                input: '$operations',
                as: 'op',
                cond: { $eq: ['$$op.status', type] },
              },
            },
          },
        },
        {
          $addFields: {
            operationDoing: { $arrayElemAt: ['$operations', 0] },
          },
        },
        // ⛔ فیلتر رکوردهایی که هیچ عملیات با status مشخص ندارند
        {
          $match: {
            operationDoing: { $ne: null },
          },
        },
        {
          $project: {
            operations: 0, // remove original operations array
          },
        },
        {
          $lookup: {
            from: 'machineusers',
            localField: 'machineID',
            foreignField: '_id',
            as: 'machineInfo',
          },
        },
        {
          $unwind: {
            path: '$machineInfo',
            preserveNullAndEmptyArrays: true,
          },
        },
        {
          $project: {
            createdAt: 1,
            operationDoing: 1,
            pelack: '$machineInfo.pelack',
          },
        },
      ])
      .exec();

    return result;
  }

  async UapdateCarWash(items: IUpadateCarwash) {
    const duration = getReadableDuration(
      items.startTime,
      new Date().toString(),
    );
    const carwash = await this.carWashModel.updateOne(
      {
        _id: new Types.ObjectId(items._id),
        'operations._id': new Types.ObjectId(items.idOperation), // مشخص کردن آیتم خاص در آرایه
      },
      {
        $set: {
          'operations.$.aftermedia': items.media, // مثلاً آرایه جدید عکس‌ها
          'operations.$.afterDate': new Date(), // یا تاریخ جدید
          'operations.$.duration': duration,
          'operations.$.status': Activiation.FINISH,
        },
      },
    );
    return carwash;
  }

  async getAllOperationWithDoingStatus(type: string, user: any) {
    const result = await this.carWashModel.aggregate([
      {
        $addFields: {
          operationDoing: {
            $filter: {
              input: '$operations',
              as: 'op',
              cond: { $eq: ['$$op.status', 'finish'] },
            },
          },
        },
      },
      {
        $match: {
          'operationDoing.0': { $exists: true },
        },
      },
      {
        $sort: { createdAt: -1 },
      },

      {
        $lookup: {
          from: 'machineusers',
          localField: 'machineID',
          foreignField: '_id',
          as: 'machineID',
        },
      },
      {
        $unwind: '$machineID',
      },
      {
        $project: {
          operationDoing: 1,
          createdAt: 1,
          pelack: '$machineID.pelack', // فقط pelack رو بگیر از machineID
        },
      },
    ]);

    return result;
  }

  async addChangeOil(items: IChangeOil, user: any) {
    const machin = await this.machineUserModle.findOne({
      pelacksys: items.machineID,
    });
    if (!machin)
      throw new HttpException(
        {
          message: 'همچنین پلاکی ثبت نشده است',
          description: 'Custom description here',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    const existInChangeOil = await this.changeOilModel.findOne({
      machineID: machin,
    });

    const operations = [
      {
        kilometer: items.kilometer,
        Services: items.operations,
      },
    ];
    if (existInChangeOil) {
      const isAlreadyAdded = existInChangeOil.repairManagerId.some(
        (id) => id.toString() === items.repairManagerId,
      );
      if (!isAlreadyAdded) {
        const updateChangeOil = await this.changeOilModel.updateOne(
          {
            _id: existInChangeOil._id,
          },
          {
            $push: {
              operations: operations,
            },
            $addToSet: {
              repairManagerId: new mongoose.Types.ObjectId(
                items.repairManagerId,
              ), // ensure uniqueness
            },
          },
        );
        const message = {
          userId: items.repairManagerId,
          message: `شماره پلاک ${machin.pelack} سرویس های دوره ای را انجام داده است لطفا جهت تایید اقدام کنید`,
        };
        this.eventEmitter.emit('message.created', message);
        return updateChangeOil;
      } else {
        const updateChangeOil = await this.changeOilModel.updateOne(
          {
            _id: existInChangeOil._id,
          },
          {
            $push: {
              operations: operations,
            },
          },
        );
        const message = {
          userId: items.repairManagerId,
          message: `شماره پلاک ${machin.pelack} سرویس های دوره ای را انجام داده است لطفا جهت تایید اقدام کنید`,
        };
        this.eventEmitter.emit('message.created', message);
        return updateChangeOil;
      }
    } else {
      const data = {
        uidTech: user.sub,
        machineID: machin._id,
        fleetmanager: machin.fleetmanager,
        repairManagerId: [items.repairManagerId],
        operations: operations,
      };
      const changeOil = await this.changeOilModel.create(data);

      const message = {
        userId: items.repairManagerId,
        message: `شماره پلاک ${machin.pelack} سرویس های دوره ای را انجام داده است لطفا جهت تایید اقدام کنید`,
      };
      this.eventEmitter.emit('message.created', message);
      return changeOil;
    }
  }

  async getAllChangeOilStatus(user: any) {
    const result = await this.changeOilModel.aggregate([
      {
        $addFields: {
          latestOperationDate: {
            $max: {
              $map: {
                input: '$operations',
                as: 'op',
                in: '$$op.createdAt',
              },
            },
          },
          operationCount: { $size: '$operations' },
        },
      },
      {
        $sort: {
          latestOperationDate: -1,
        },
      },
      {
        $lookup: {
          from: 'machineusers',
          localField: 'machineID',
          foreignField: '_id',
          as: 'machineID',
        },
      },
      {
        $unwind: '$machineID',
      },
      {
        $project: {
          operations: 1,
          createdAt: 1,
          latestOperationDate: 1,
          operationCount: 1,
          pelack: '$machineID.pelack',
        },
      },
    ]);

    return result;
  }
}
