import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, Types } from 'mongoose';
import { MachineUser } from 'src/schemas/machine/user.machine.schema';
import { RequestRepair } from 'src/schemas/repair/request_repair.schema';
import { Repairmanager } from 'src/schemas/users/repairmanager.schema';
import { CreateAllUserDto } from 'src/user/dto/user_create.dto';
import { IActionStatus } from './dto/action_req.dto';
import { ISendToAccept } from './interface/action_req.iterface';
import { Activiation, RepairEnumStatus, Roles } from 'src/constanse/enums';
import { IStatusTech } from './dto/tech.status.dto';
import { IAsingTechRequest } from './interface/asing_tech_request.i';
import { Technician } from 'src/schemas/users/technician.schema';
import {
  IConsidering,
  IDeleteChecup,
  IDeleteConsildering,
} from 'src/repair/interface/repair.interface';
import { Customer } from 'src/schemas/cutormer/customer.schema';
import { MachinType } from 'src/schemas/repair/MachinType.schema';
import { ChekList } from 'src/schemas/repair/accept_form.schema';
import { IChekList } from './interface/accept_form.i';
import { VisitForm } from 'src/schemas/repair/visit_form.schema';
import {
  IRequestByRepairMang,
  IRequestRepair,
} from 'src/repair/interface/request_repair.interface';
import { CarWash } from 'src/schemas/machine/car_wash.shcema';
import { ChangeOil } from 'src/schemas/machine/change_oil.schema';
import { IApproveOil, IREquestOil } from './interface/oil.i';
import { Driver } from 'src/schemas/users/driver.schema';
import { User } from 'src/schemas/users/users.schema';
import { Type } from 'class-transformer';

@Injectable()
export class RepairmanagerService {
  constructor(
    @InjectModel(Repairmanager.name)
    private repairManager: Model<Repairmanager>,
    @InjectModel(MachineUser.name)
    private readonly machinUseModle: Model<MachineUser>,
    @InjectModel(RequestRepair.name)
    private readonly requestRepairModel: Model<RequestRepair>,
    @InjectModel(Technician.name)
    private readonly technecianModel: Model<Technician>,
    @InjectModel(Customer.name)
    private readonly customerModel: Model<Customer>,
    @InjectModel(MachinType.name)
    private readonly machinTypeModel: Model<MachinType>,
    @InjectModel(ChekList.name)
    private readonly chekListModel: Model<ChekList>,
    @InjectModel(VisitForm.name)
    private readonly visitFormModel: Model<VisitForm>,
    @InjectModel(MachineUser.name)
    private readonly machineUserModel: Model<MachineUser>,
    @InjectModel(CarWash.name)
    private readonly carWashModel: Model<CarWash>,
    @InjectModel(ChangeOil.name)
    private readonly changeOilModel: Model<ChangeOil>,
    @InjectModel(Driver.name)
    private readonly driverModel: Model<Driver>,
    @InjectModel(User.name)
    private readonly userModel: Model<User>,

    private eventEmitter: EventEmitter2,
  ) {}
  @OnEvent('user.repairmanager.created')
  async createDriver(user: CreateAllUserDto) {
    const driver = await this.repairManager.create(user);
    driver.save();
  }

  async getRequestRepair(user: any) {
    const repair = await this.repairManager.findOne({ uid: user.sub }).exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repair._id,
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
          $or: [
            { 'lastStatus.status': 'accept_by_fleetrmanager_send_date' },
            { 'lastStatus.status': 'request_by_driver_send_date' },
            { 'lastStatus.status': 'request_to_repairmanager' },
          ],
          // Filter only if the last status matches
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
          fleetManagerDetails: {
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

  async getRequestConsidering(user: any) {
    const repair = await this.repairManager.findOne({ uid: user.sub }).exec();
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repair._id,
        },
      },
      {
        $addFields: {
          lastStatus: {
            $arrayElemAt: ['$status', -1], // استخراج آخرین وضعیت از آرایه
          },
        },
      },
      {
        $match: {
          'lastStatus.status': 'accept_repair_checking', // فیلتر بر اساس آخرین وضعیت
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // اطمینان از وجود lastStatus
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
        $lookup: {
          from: 'fleetmanagers', // نام مجموعه برای مدیران ناوگان
          localField: 'fleetId',
          foreignField: '_id',
          as: 'fleetManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$fleetManagerDetails',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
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
          from: 'drivers', // نام مجموعه برای رانندگان
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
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
          lastStatus: { $first: '$lastStatus' },
          requestRepairList: { $push: '$requestRepairList' },
          createdAt: { $first: '$createdAt' },
          repairManagerDetails: { $first: '$repairManagerDetails' },
          fleetManagerDetails: { $first: '$fleetManagerDetails' },
          driverDetaile: { $first: '$driverDetaile' },
          machineDetails: { $first: '$machineDetails' },
          machine: { $first: '$machine' },
          dateAction: { $first: '$dateAction' },
        },
      },
      {
        $project: {
          lastStatus: 1,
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
          },
          createdAt: 1,
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
          },
          fleetManagerDetails: {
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
  async getRequestConsideringById(idr: string) {
    console.log(idr);
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idr),
        },
      },
      {
        $addFields: {
          lastStatus: {
            $arrayElemAt: ['$status', -1], // استخراج آخرین وضعیت از آرایه
          },
        },
      },

      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // اطمینان از وجود lastStatus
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
        $lookup: {
          from: 'fleetmanagers', // نام مجموعه برای مدیران ناوگان
          localField: 'fleetId',
          foreignField: '_id',
          as: 'fleetManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$fleetManagerDetails',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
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
          from: 'drivers', // نام مجموعه برای رانندگان
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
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
          lastStatus: { $first: '$lastStatus' },
          requestRepairList: { $push: '$requestRepairList' },
          createdAt: { $first: '$createdAt' },
          repairManagerDetails: { $first: '$repairManagerDetails' },
          fleetManagerDetails: { $first: '$fleetManagerDetails' },
          driverDetaile: { $first: '$driverDetaile' },
          machineDetails: { $first: '$machineDetails' },
          machine: { $first: '$machine' },
          dateAction: { $first: '$dateAction' },
        },
      },
      {
        $project: {
          lastStatus: 1,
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
          },
          createdAt: 1,
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
          },
          fleetManagerDetails: {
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
    console.log(result);
    return result[0];
  }

  async getRequestWatingToAcccep(user: any) {
    const repair = await this.repairManager.findOne({ uid: user.sub }).exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repair._id,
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
          requestRepairList: {
            name: 1,
            description: 1,
            userRequest: 1,
            status: 1,
            _id: 1,
            createdAt: 1,
            statusReapirmanager: 1,
          },
          createdAt: 1,
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
          },
          fleetManagerDetails: {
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

  async getRequestAccceptedToRepairing(user: any) {
    const repair = await this.repairManager.findOne({ uid: user.sub }).exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repair._id,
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
          'lastStatus.status': 'accept_to_repairing', // Filter only if the last status matches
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
          fleetManagerDetails: {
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

  async getRequestRepairing(us: any) {
    let uid = us.sub;

    const repair = await this.repairManager.findOne({ uid: uid }).exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repair._id,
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
          'lastStatus.status': 'repairing',
          // requestRepairList: {
          //   $all: [
          //     {
          //       $elemMatch: {
          //         statusReapirmanager: { $ne: 'finished_repairing' },
          //       },
          //     },
          //   ],
          // },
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
          fleetManagerDetails: {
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

  async getRequestFinishedRepairing(user: any) {
    const repair = await this.repairManager.findOne({ uid: user.sub }).exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repair._id,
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
          'lastStatus.status': 'finished_repairing', // Filter only if the last status matches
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
          fleetManagerDetails: {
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

  async getRequestDelivery(user: any) {
    let uid = user.sub;

    const repair = await this.repairManager.findOne({ uid: uid }).exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repair._id,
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
          createdAt: 1,
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
          },
          fleetManagerDetails: {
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
  async getSendToReaper(user: any) {
    const repair = await this.repairManager.findOne({ uid: user.sub }).exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repair._id,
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
          $or: [
            { 'lastStatus.status': 'accept_by_repairmanager_send_date' },
            { 'lastStatus.status': 'accept_by_repairmanager_send_machine' },
          ],
          // Filter only if the last status matches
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
          fleetManagerDetails: {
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

  async actionStatusReq(item: IActionStatus, user: any) {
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

    const getId: RequestRepair = await this.requestRepairModel.findOne({
      _id: new Types.ObjectId(item.idr),
    });
    switch (item.status) {
      case RepairEnumStatus.ACCEPT_BY_REPAIR_MANAGER_SEND_DATE:
        if (getId.driverId && !getId.fleetId) {
          const not = {
            userId: getId.driverId,
            message: 'refresh_acceptrequest',
          };
          const message = {
            userId: getId.driverId,
            message:
              'درخواست شما از طرف تعمیرگاه پذیرفته شد. لطفا از طریق منوی درخواست تاریخ ارسال را ثبت کنید',
          };
          this.eventEmitter.emit('not.message.created', not);
          this.eventEmitter.emit('message.created', message);
        } else if (getId.fleetId) {
          const not = {
            userId: getId.fleetId,
            message: 'refresh_acceptrequest',
          };
          const message = {
            message: 'درخواست شما از طرف تعمیرگاه پذیرفته شد',
          };
          this.eventEmitter.emit('not.message.created', not);
          this.eventEmitter.emit('message.created', message);
        }
        break;
      case RepairEnumStatus.REPAIRING:
        const startReparing = await this.requestRepairModel.updateOne(
          {
            _id: new Types.ObjectId(item.idr),
            'requestRepairList.status': Activiation.ACTIVE,
          },
          {
            $set: {
              'requestRepairList.$.statusReapirmanager': item.status,
            },
          },
        );
        getId.requestRepairList.forEach((element) => {
          if (element.statusReapirmanager === 'repairing') {
            element.uidTechnician.forEach((element) => {
              const message = {
                userId: element.idt,
                message: 'تکنسین محترم شما یک سرویس تعمیر دارید.',
              };
              this.eventEmitter.emit('message.created', message);
            });
          }
        });

      default:
        break;
    }
    return result;
  }

  async dateAcceptMachine(item: ISendToAccept, user: any) {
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
        'dateAction.acceptanceAt': item.date,
      },
    );
    const getId = await this.requestRepairModel.findOne({
      _id: new Types.ObjectId(item.idr),
    });

    switch (item.status) {
      case RepairEnumStatus.ACCEPT_BY_REPAIR_MANAGER_SEND_DATE:
        if (getId.driverId && !getId.fleetId) {
          const not = {
            userId: getId.driverId,
            message: 'refresh_acceptrequest',
          };
          const message = {
            userId: getId.driverId,
            message: `درخواست تعمیر توسط تعمیرگاه پذیرفته شد.`,
          };
          this.eventEmitter.emit('not.message.created', not);
          this.eventEmitter.emit('message.created', message);
        } else if (getId.fleetId) {
          const not = {
            userId: getId.fleetId,
            message: 'refresh_acceptrequest',
          };
          const message = {
            userId: getId.fleetId,
            message: `درخواست تعمیر توسط تعمیرگاه پذیرفته شد.`,
          };
          this.eventEmitter.emit('not.message.created', not);
          this.eventEmitter.emit('message.created', message);
        }
        break;
      case RepairEnumStatus.ACCEPT_BY_REPAIR_MANAGER_SEND_MACHINE:
        if (getId.driverId && !getId.fleetId) {
          const not = {
            userId: getId.driverId,
            message: 'refresh_acceptrequest',
          };
          const message = {
            userId: getId.driverId,
            message: `درخواست تعمیر توسط تعمیرگاه پذیرفته شد.`,
          };
          this.eventEmitter.emit('not.message.created', not);
          this.eventEmitter.emit('message.created', message);
        } else if (getId.fleetId) {
          const not = {
            userId: getId.fleetId,
            message: 'refresh_acceptrequest',
          };
          const message = {
            userId: getId.fleetId,
            message: `درخواست تعمیر توسط تعمیرگاه پذیرفته شد.`,
          };
          this.eventEmitter.emit('not.message.created', not);
          this.eventEmitter.emit('message.created', message);
        }
        break;
      case RepairEnumStatus.ACCEPT_REPAIR_CHEKING:
        let customerFiled: any = {
          repairManagerId: getId.repairManagerId,
        };
        if (getId.driverId && !getId.fleetId) {
          customerFiled.idDriver = getId.driverId;
        } else if (getId.fleetId) {
          customerFiled.idFleet = getId.fleetId;
        }
        const customer = await this.customerModel.create(customerFiled);
        customer.save();
        const not = {
          userId: getId.driverId,
          message: 'refresh_acceptrequest',
        };
        const message = {
          userId: getId.driverId,
          message: `ماشین در تاریخ ${item.date} وارد تعمیرگاه شد و درحال چکاپ اولیه میباشد`,
        };
        this.eventEmitter.emit('not.message.created', not);
        this.eventEmitter.emit('message.created', message);
        if (getId.fleetId) {
          const not = {
            userId: getId.fleetId,
            message: 'refresh_acceptrequest',
          };
          const message = {
            userId: getId.fleetId,
            message: `ماشین در تاریخ ${item.date} وارد تعمیرگاه شد و درحال چکاپ اولیه میباشد`,
          };
          this.eventEmitter.emit('not.message.created', not);
          this.eventEmitter.emit('message.created', message);
        }
        break;
      case RepairEnumStatus.SEND_CHEKLIST_FOR_ACCEPT:
        if (getId.driverId && !getId.fleetId) {
          const not = {
            userId: getId.driverId,
            message: 'refresh_sendcheckup',
          };
          const message = {
            userId: getId.driverId,
            message: `چکاپ اولیه انجام جهت تایید تعمیر لطفا دکمه تایید تعمیر را بفشارید`,
          };
          this.eventEmitter.emit('not.message.created', not);
          this.eventEmitter.emit('message.created', message);
        } else if (getId.fleetId) {
          const not = {
            userId: getId.fleetId,
            message: 'refresh_acceptrequest',
          };
          const message = {
            userId: getId.fleetId,
            message: `چکاپ اولیه انجام جهت تایید تعمیر لطفا دکمه تایید تعمیر را بفشارید`,
          };
          this.eventEmitter.emit('not.message.created', not);
          this.eventEmitter.emit('message.created', message);
        }
        break;
      default:
        break;
    }

    return result;
  }

  async getAllTechToReg(status: Activiation, user: any) {
    const repairmanager = await this.repairManager.aggregate([
      {
        $match: {
          uid: new Types.ObjectId(user.sub),
        },
      },
      {
        $unwind: '$technecian', // Break down the technecian array into individual documents
      },
      {
        $match: {
          'technecian.status': status, // Filter by the provided status
        },
      },
      {
        $lookup: {
          from: 'technicians', // Ensure this matches the exact collection name
          localField: 'technecian.idt', // Field in requestRepairModel
          foreignField: '_id', // Field in technicians
          as: 'technicianDetails', // Output array
        },
      },
      {
        $unwind: {
          path: '$technicianDetails',
          preserveNullAndEmptyArrays: true, // Keep docs even if no match
        },
      },
      {
        $project: {
          _id: 0,
          'technicianDetails._id': 1,
          'technicianDetails.uid': 1,
          'technicianDetails.name': 1,
          'technicianDetails.imageprofile': 1,
          'technicianDetails.filed': 1,
          'technicianDetails.description': 1,
          'technicianDetails.createdAt': 1,
        },
      },
      {
        $replaceRoot: {
          newRoot: '$technicianDetails', // Replace the root document with technicianDetails
        },
      },
    ]);
    return repairmanager;
  }
  async updateStatusTechnecian(item: IStatusTech, user: any) {
    const result = await this.repairManager.updateOne(
      {
        uid: new Types.ObjectId(user.sub),
        'technecian.idt': new Types.ObjectId(item.idt),
      },
      {
        $set: {
          'technecian.$.status': item.status,
        },
      },
    );
    const repair = await this.repairManager.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    const tech = await this.technecianModel.updateOne(
      {
        _id: new Types.ObjectId(item.idt),
        'wirkshos.idw': new Types.ObjectId(repair._id),
      },
      {
        'wirkshos.$.status': item.status,
      },
    );

    return { result, tech };
  }

  async asingnTechniacl(item: IAsingTechRequest) {
    const result = await this.requestRepairModel.updateOne(
      {
        _id: new Types.ObjectId(item.requestId),
        'requestRepairList._id': item.idFiled,
      },
      {
        $push: {
          'requestRepairList.$.uidTechnician': { idt: item.uidTechnician },
        },
        $set: {
          'requestRepairList.$.statusReapirmanager':
            Activiation.INITIAL_CONSIDERING,
        },
      },
    );
    const not = {
      userId: item.uidTechnician,
      message: 'refresh_checup',
    };
    const message = {
      userId: item.uidTechnician,
      message: `تکنسین محترم برای شما چکاپ اولیه مشخص شده است`,
    };
    this.eventEmitter.emit('not.message.created', not);
    this.eventEmitter.emit('message.created', message);
    return await this.getOneRequestWithTechnecian(item.requestId);
  }
  async removeAsingnTechniacl(item: IAsingTechRequest) {
    const result = await this.requestRepairModel.updateOne(
      {
        _id: new Types.ObjectId(item.requestId),
        'requestRepairList._id': item.idFiled,
      },
      {
        $pull: {
          'requestRepairList.$.uidTechnician': {
            idt: new Types.ObjectId(item.uidTechnician),
          },
        },
      },
    );

    return await this.getOneRequestWithTechnecian(item.requestId);
  }

  async getOneRequestWithTechnecian(id: string) {
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(id),
        },
      },
      {
        $addFields: {
          lastStatus: {
            $arrayElemAt: ['$status', -1], // استخراج آخرین وضعیت از آرایه
          },
        },
      },
      {
        $match: {
          'lastStatus.status': 'accept_repair_checking', // فیلتر بر اساس آخرین وضعیت
        },
      },
      {
        $match: {
          lastStatus: { $exists: true, $ne: null }, // اطمینان از وجود lastStatus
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
        $lookup: {
          from: 'fleetmanagers', // نام مجموعه برای مدیران ناوگان
          localField: 'fleetId',
          foreignField: '_id',
          as: 'fleetManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$fleetManagerDetails',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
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
          from: 'drivers', // نام مجموعه برای رانندگان
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },
      {
        $unwind: {
          path: '$driverDetaile',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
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
          lastStatus: { $first: '$lastStatus' },
          requestRepairList: { $push: '$requestRepairList' },
          createdAt: { $first: '$createdAt' },
          repairManagerDetails: { $first: '$repairManagerDetails' },
          fleetManagerDetails: { $first: '$fleetManagerDetails' },
          driverDetaile: { $first: '$driverDetaile' },
          machineDetails: { $first: '$machineDetails' },
          machine: { $first: '$machine' },
          dateAction: { $first: '$dateAction' },
        },
      },
      {
        $project: {
          lastStatus: 1,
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
          },
          createdAt: 1,
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
          },
          fleetManagerDetails: {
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
    return result[0];
  }

  async cheupReader(idrequest: string) {
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idrequest),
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
        $lookup: {
          from: 'fleetmanagers', // نام مجموعه برای مدیران ناوگان
          localField: 'fleetId',
          foreignField: '_id',
          as: 'fleetManagerDetails',
        },
      },
      {
        $unwind: {
          path: '$fleetManagerDetails',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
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
          from: 'drivers', // نام مجموعه برای رانندگان
          localField: 'driverId',
          foreignField: '_id',
          as: 'driverDetaile',
        },
      },

      {
        $unwind: {
          path: '$driverDetaile',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
        },
      },
      {
        $unwind: {
          path: '$requestRepairList',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
        },
      },
      {
        $unwind: {
          path: '$acceptMachin',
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
          lastStatus: { $first: '$lastStatus' },
          requestRepairList: { $push: '$requestRepairList' },
          createdAt: { $first: '$createdAt' },
          repairManagerDetails: { $first: '$repairManagerDetails' },
          fleetManagerDetails: { $first: '$fleetManagerDetails' },
          driverDetaile: { $first: '$driverDetaile' },
          machineDetails: { $first: '$machineDetails' },
          machine: { $first: '$machine' },
          dateAction: { $first: '$dateAction' },
          acceptMachin: { $first: '$acceptMachin' },
        },
      },
      {
        $project: {
          status: 1,
          acceptMachin: 1,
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
          },
          createdAt: 1,
          repairManagerDetails: {
            workshop: 1,
            logo: 1,
          },
          fleetManagerDetails: {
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
              $toDouble: {
                $ifNull: ['$requestRepairList.considering.finalfee', '0'], // Handle null or missing values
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
    const totalFinalFeeAfterResult = totalFinalFeeAfter[0] || {
      totalFinalFee: 0,
    };
    return {
      request: result[0],
      totalFinalFee: totalFinalFeeResult.totalFinalFee,
      totalTechFee: totalFinalFeeResult.totalTechFee,
      totalFinalFeeAfter: totalFinalFeeAfterResult.totalFinalFee,
    };
  }

  async updateInitailRequest(items: IConsidering) {
    const setFields: any = {
      'requestRepairList.$[outer].considering.$[inner].title': items.title,
      'requestRepairList.$[outer].considering.$[inner].description':
        items.description,
      'requestRepairList.$[outer].considering.$[inner].feeRepairman':
        items.feeRepairman,
      'requestRepairList.$[outer].considering.$[inner].finalfee':
        items.finalfee,
    };
    const update: any = { $set: setFields };
    // فقط اگر media وجود داشته باشد، مقداردهی شود
    if (items.media && items.media.length > 0) {
      update.$push = {
        'requestRepairList.$[outer].considering.$[inner].media': {
          $each: items.media, // اضافه کردن چندین media به آرایه
        },
      };
    }
    const initialRequest = await this.requestRepairModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(items.idr),
        'requestRepairList._id': new Types.ObjectId(items.idrequestItem),
        'requestRepairList.considering._id': new Types.ObjectId(
          items.idConsider,
        ),
      },
      update,
      {
        arrayFilters: [
          { 'outer._id': new Types.ObjectId(items.idrequestItem) },
          { 'inner._id': new Types.ObjectId(items.idConsider) },
        ],
        new: true, // بازگرداندن سند جدید بعد از update
      },
    );

    return initialRequest;
  }
  async deleteImageChecup(itemDelete: IDeleteChecup) {
    let result: any;

    if (itemDelete.description) {
      result = await this.requestRepairModel.findOneAndUpdate(
        {
          _id: new Types.ObjectId(itemDelete.idr),
        },
        {
          $set: {
            'requestRepairList.$[outer].considering.$[inner].media.$[media].description':
              itemDelete.description,
          },
        },
        {
          arrayFilters: [
            { 'outer._id': new Types.ObjectId(itemDelete.idrequestItem) },
            { 'inner._id': new Types.ObjectId(itemDelete.idConsider) },
            { 'media._id': new Types.ObjectId(itemDelete.idImage) }, // 👈 if each media has an _id
          ],
          new: true,
        },
      );
    } else {
      result = await this.requestRepairModel.findOneAndUpdate(
        {
          _id: new Types.ObjectId(itemDelete.idr),
        },
        {
          $pull: {
            'requestRepairList.$[outer].considering.$[inner].media': {
              _id: new Types.ObjectId(itemDelete.idImage),
            },
          },
        },
        {
          arrayFilters: [
            { 'outer._id': new Types.ObjectId(itemDelete.idrequestItem) },
            { 'inner._id': new Types.ObjectId(itemDelete.idConsider) },
          ],
        },
      );
    }

    return result;
  }
  async deleteInitailRequest(items: IDeleteConsildering) {
    console.log(items);
    const result = await this.requestRepairModel.updateOne(
      {
        _id: new Types.ObjectId(items.idr),
        'requestRepairList._id': new Types.ObjectId(items.idrequestItem),
      },
      {
        $pull: {
          'requestRepairList.$[outer].equepmentList': {
            _id: new Types.ObjectId(items.idConsider),
          },
        },
      },
      {
        // Return the updated document
        arrayFilters: [
          { 'outer._id': new Types.ObjectId(items.idrequestItem) },
        ],
      },
    );
    return result;
  }

  async getTotalAmar(user: any) {
    const repairmanager = await this.repairManager.findOne({
      uid: new Types.ObjectId(user.sub),
    });
    if (repairmanager) {
      const repairing = await this.requestRepairModel.aggregate([
        {
          $match: {
            repairManagerId: repairmanager._id,
          },
        },
        {
          $addFields: {
            lastStatus: {
              $arrayElemAt: ['$status', -1], // استخراج آخرین وضعیت از آرایه
            },
          },
        },
        {
          $match: {
            'lastStatus.status': 'repairing', // فیلتر بر اساس آخرین وضعیت
          },
        },
        {
          $match: {
            lastStatus: { $exists: true, $ne: null }, // اطمینان از وجود lastStatus
          },
        },
      ]);
      const finished_repairing = await this.requestRepairModel.aggregate([
        {
          $match: {
            repairManagerId: repairmanager._id,
          },
        },
        {
          $addFields: {
            lastStatus: {
              $arrayElemAt: ['$status', -1], // استخراج آخرین وضعیت از آرایه
            },
          },
        },
        {
          $match: {
            'lastStatus.status': 'delivered', // فیلتر بر اساس آخرین وضعیت
          },
        },
        {
          $match: {
            lastStatus: { $exists: true, $ne: null }, // اطمینان از وجود lastStatus
          },
        },
      ]);
      const delivery = await this.requestRepairModel.aggregate([
        {
          $match: {
            repairManagerId: repairmanager._id,
          },
        },

        {
          $addFields: {
            lastStatus: {
              $arrayElemAt: ['$status', -1], // استخراج آخرین وضعیت از آرایه
            },
          },
        },
        {
          $match: {
            'lastStatus.status': 'delivering', // فیلتر بر اساس آخرین وضعیت
          },
        },
      ]);
      return {
        repairing: repairing.length,
        finished_repairing: finished_repairing.length,
        delivery: delivery.length,
      };
    }
    return [];
  }

  async repairing(idrequest: string) {
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          _id: new Types.ObjectId(idrequest),
        },
      },
      {
        $unwind: {
          path: '$requestRepairList',
          preserveNullAndEmptyArrays: true, // اجازه به null در صورت عدم تطابق
        },
      },
      {
        $match: {
          'requestRepairList.status': 'active',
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
          createdAt: 1,
          dateAction: 1,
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
      request: result[0],
      feeEquempment: {
        organ: feeEquempment[0].totalOrginalFeeEqepment || 0,
        final: feeEquempment[0].totalFinalFeeEqepment || 0,
      },
      feeRepairing: {
        tecknecian: feeRepairing[0].totalFinalRepairing || 0,
        final: feeRepairing[0].totalTechRepairing || 0,
      },
      totalFinalFee: totalFinalFee[0]?.totalFinalFee || 0,
      totalTechFee: totalFinalFee[0]?.totalTechFee || 0,
      totalFinalFeeAfter: totalFinalFeeAfter[0]?.totalFinalFee || 0,
    };
  }

  async istsRepaired(us: any) {
    let uid = us.sub;
    //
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
        getUidFleep[0].accessMenu.some((item: any) => item === 'repair_event');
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
    }

    const repair = await this.repairManager.findOne({ uid: uid }).exec();

    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repair._id,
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
          // Ensure all elements in requestRepairList have statusReapirmanager: 'finished_repairing'
          requestRepairList: {
            $not: {
              $elemMatch: {
                statusReapirmanager: { $ne: 'finished_repairing' },
              },
            },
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
          fleetManagerDetails: {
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

  async delivering(item: { idr: string; status: string }, us: any) {
    let uid = us.sub;
    //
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
        getUidFleep[0].accessMenu.some((item: any) => item === 'repair_event');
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
    }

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
    const getid = await this.requestRepairModel
      .findOne(new Types.ObjectId(item.idr))
      .populate('machineID')
      .populate('repairManagerId');

    const statusDat = {
      status: item.status,
      uidRequest: uid,
    };

    const result = await this.requestRepairModel.updateOne(
      { _id: new Types.ObjectId(item.idr) },
      {
        $push: {
          status: statusDat,
        },
      },
    );
    if (item.status === RepairEnumStatus.DELIVERING) {
      if (getid.repairManagerId) {
        const not = {
          userId: getid.repairManagerId,
          message: `ماشین به شماره پلاک ${getid.machineID.pelack.join(' ')} تعمیر شد و اماده تحویل می باشد. \n ${getid.repairManagerId.workshop}`,
        };
        this.eventEmitter.emit('message.created', not);
      } else {
        const not = {
          userId: getid.driverId,
          message: `ماشین به شماره پلاک ${getid.machineID.pelack[2]}${getid.machineID.pelack[1]}${getid.machineID.pelack[3]} ${getid.machineID.pelack[0]}تعمیر شد و اماده تحویل می باشد .\n ${getid.repairManagerId.workshop}`,
        };
      }
    } else if (item.status === RepairEnumStatus.DELIVERED) {
      if (getid.repairManagerId) {
        const not = {
          userId: getid.repairManagerId,
          message: `ماشین به شماره پلاک ${getid.machineID.pelack.join(' ')} تعمیر شد و تحویل داده شد. \n ${getid.repairManagerId.workshop}`,
        };
        this.eventEmitter.emit('message.created', not);
      } else {
        const not = {
          userId: getid.driverId,
          message: `ماشین به شماره پلاک ${getid.machineID.pelack[2]}${getid.machineID.pelack[1]}${getid.machineID.pelack[3]} ${getid.machineID.pelack[0]}تعمیر شد و تحویل داده شد .\n ${getid.repairManagerId.workshop}`,
        };
      }
    }

    return { success: true };
  }

  async customersList(us: any) {
    let uid = us.sub;
    //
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
        getUidFleep[0].accessMenu.some((item: any) => item === 'customers');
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
    }

    const repairManager = await this.repairManager.findOne({
      uid: new Types.ObjectId(uid),
    });
    const result = await this.customerModel.aggregate([
      {
        $match: {
          repairManagerId: repairManager._id,
        },
      },
      {
        $group: {
          _id: '$idFleet',
          count: { $sum: 1 },
        },
      },
      {
        $facet: {
          fromFleetManagers: [
            {
              $lookup: {
                from: 'fleetmanagers',
                localField: '_id',
                foreignField: '_id',
                as: 'fleet',
              },
            },
            {
              $unwind: {
                path: '$fleet',
                preserveNullAndEmptyArrays: false,
              },
            },
            {
              $project: {
                fleetId: '$_id',
                count: 1,
                name: '$fleet.workshop',
                logo: '$fleet.logo',
                type: { $literal: 'fleet' },
              },
            },
          ],
          fromDrivers: [
            {
              $lookup: {
                from: 'drivers',
                localField: '_id',
                foreignField: '_id',
                as: 'driver',
              },
            },
            {
              $unwind: {
                path: '$driver',
                preserveNullAndEmptyArrays: false,
              },
            },
            {
              $project: {
                fleetId: '$_id',
                count: 1,
                name: '$driver.name',
                logo: '$driver.imageprofile',
                type: { $literal: 'driver' },
              },
            },
          ],
        },
      },
      {
        $project: {
          data: {
            $concatArrays: ['$fromFleetManagers', '$fromDrivers'],
          },
        },
      },
      {
        $unwind: '$data',
      },
      {
        $replaceRoot: { newRoot: '$data' },
      },
    ]);

    return result;
  }

  async addAcceptFormPure(items: IChekList, us: any) {
    let uid = us.sub;
    //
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
      const repairManagerId = await this.repairManager.findOne({
        uid: getUidFleep[0]._id,
      });
      items.repairManagerId = repairManagerId._id.toString();
    }

    //change user id when sub user is exist
    const accept_form = await this.chekListModel.create(items);
    return accept_form;
  }
  async addMachinType(item: { name: string }, us: any) {
    let uid = us.sub;
    //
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
      const repairManagerId = await this.repairManager.findOne({
        uid: getUidFleep[0]._id,
      });
    }

    //change user id when sub user is exist
    const repairManage = await this.repairManager
      .findOne({
        uid: new Types.ObjectId(uid),
      })
      .exec();
    const data = {
      repairManagerId: repairManage._id,
      name: item.name,
    };
    const machinType = await this.machinTypeModel.create(data);
    return machinType;
  }

  async getAllAcceptFormItems(us: any) {
    let uid = us.sub;
    //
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
        getUidFleep[0].accessMenu.some((item: any) => item === 'formaccept');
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
    }

    //change user id when sub user is exist
    const repairManagerId = await this.repairManager.findOne({
      uid: new Types.ObjectId(uid),
    });

    return await this.chekListModel
      .find({
        repairManagerId: repairManagerId._id,
      })
      .exec();
  }

  async getMachinType(us: any) {
    let uid = us.sub;
    //
    const isuserInSub = await this.userModel
      .findOne({ _id: new Types.ObjectId(uid) })
      .exec();
  }

  async modifyAcceptForm(item: any, us: any) {
    if (item.action === 'update_title') {
      const accept_form = await this.chekListModel.findByIdAndUpdate(
        {
          _id: new Types.ObjectId(item.id),
        },
        {
          $set: {
            title: item.title,
          },
        },
      );
      return accept_form;
    } else if (item.action === 'add_sub_item') {
      const accept_form = await this.chekListModel.findByIdAndUpdate(
        {
          _id: new Types.ObjectId(item.id),
        },
        {
          $push: {
            sugroup: item.sugroup,
          },
        },
      );
      return accept_form;
    } else if (item.subId && item.action === 'update_sub_item') {
      const accept_form = await this.chekListModel.updateOne(
        { _id: item.id },
        {
          $set: {
            'sugroup.$[elem].name': item.name,
          },
        },
        {
          arrayFilters: [{ 'elem._id': new Types.ObjectId(item.subId) }],
        },
      );
      return accept_form;
    } else if (item.subId && item.action === 'delete_sub_item') {
      const accept_form = await this.chekListModel.findByIdAndUpdate(
        new Types.ObjectId(item.id),
        {
          $pull: {
            sugroup: { _id: new Types.ObjectId(item.subId) },
          },
        },
      );
      return accept_form;
    }
    return {
      message: 'not found',
    };
  }
  async getMachineType(user: any) {
    let uid = user.sub;
    //change user id when sub user is exist
    const isuserInSub = await this.userModel
      .findOne({ _id: new Types.ObjectId(uid) })
      .exec();
    if (isuserInSub.role === Roles.EMPLOYMENT) {
      const getUidFleep = await this.userModel.aggregate([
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
      ]);
      const permission =
        getUidFleep[0] &&
        getUidFleep[0].accessMenu &&
        getUidFleep[0].accessMenu.some(
          (item: any) => item === 'checkform' || item === 'formaccept',
        );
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
    }
    //change user id when sub user is exist
    const repairManage = await this.repairManager.findOne({
      uid: new Types.ObjectId(uid),
    });
    return await this.machinTypeModel
      .find({
        repairManagerId: repairManage._id,
      })
      .exec();
  }

  async createAccept(items: any, user: any, idr: string, ida: string) {
    const request = await this.requestRepairModel.findOne({
      _id: new Types.ObjectId(idr),
    });
    if (ida) {
      const initialRequest = await this.requestRepairModel.findOneAndUpdate(
        {
          _id: new Types.ObjectId(idr),
          'acceptMachin._id': new Types.ObjectId(ida),
        },
        {
          $push: {
            'acceptMachin.result': items.result,
            'acceptMachin.media': items.media,
          },
        },
      );
      const message = {
        userId: request.driverId,
        message: 'راننده محترم لطفا فرم پذیرش را تایید کنید',
      };
      this.eventEmitter.emit('message.created', message);
      const no = {
        userId: request.driverId,
        message: 'refresh_acceptrequest',
      };
    } else {
      const initialRequest = await this.requestRepairModel.findOneAndUpdate(
        {
          _id: new Types.ObjectId(idr),
        },
        {
          acceptMachin: items,
        },
      );
      const message = {
        userId: request.driverId,
        message: 'راننده محترم لطفا فرم پذیرش را تایید کنید',
      };
      this.eventEmitter.emit('message.created', message);
      const no = {
        userId: request.driverId,
        message: 'refresh_acceptrequest',
      };
      this.eventEmitter.emit('not.message.created', no);
      return initialRequest;
    }
  }
  async getAcceptRequest(idr: string) {
    const acceptMachin = await this.requestRepairModel
      .findOne({
        _id: new Types.ObjectId(idr),
      })
      .select('acceptMachin');
    return acceptMachin.acceptMachin;
  }

  async getAllVisitFormItems(user: any) {
    let uid = user.sub;
    //change user id when sub user is exist
    const isuserInSub = await this.userModel
      .findOne({ _id: new Types.ObjectId(uid) })
      .exec();
    if (isuserInSub.role === Roles.EMPLOYMENT) {
      const getUidFleep = await this.userModel.aggregate([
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
      ]);
      const permission =
        getUidFleep[0] &&
        getUidFleep[0].accessMenu &&
        getUidFleep[0].accessMenu.some(
          (item: any) => item === 'checkform' || item === 'formaccept',
        );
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
    }
    //change user id when sub user is exist
    const repairManage = await this.repairManager.findOne({
      uid: new Types.ObjectId(uid),
    });
    return await this.visitFormModel
      .find({
        repairManagerId: repairManage._id,
      })
      .exec();
  }
  async modifyVisitFrmForm(item: any) {
    if (item.action === 'update_title') {
      const accept_form = await this.visitFormModel.findByIdAndUpdate(
        {
          _id: new Types.ObjectId(item.id),
        },
        {
          $set: {
            title: item.title,
          },
        },
      );
      return accept_form;
    } else if (item.action === 'add_sub_item') {
      const accept_form = await this.visitFormModel.findByIdAndUpdate(
        {
          _id: new Types.ObjectId(item.id),
        },
        {
          $push: {
            sugroup: item.sugroup,
          },
        },
      );
      return accept_form;
    } else if (item.subId && item.action === 'update_sub_item') {
      const accept_form = await this.visitFormModel.updateOne(
        { _id: item.id },
        {
          $set: {
            'sugroup.$[elem].name': item.name,
          },
        },
        {
          arrayFilters: [{ 'elem._id': new Types.ObjectId(item.subId) }],
        },
      );
      return accept_form;
    } else if (item.subId && item.action === 'delete_sub_item') {
      const accept_form = await this.visitFormModel.findByIdAndUpdate(
        new Types.ObjectId(item.id),
        {
          $pull: {
            sugroup: { _id: new Types.ObjectId(item.subId) },
          },
        },
      );
      return accept_form;
    }
    return {
      message: 'not found',
    };
  }
  async addVisitForm(items: IChekList, us: any) {
    let uid = us.sub;

    const isuserInSub = await this.userModel
      .findOne({ _id: new Types.ObjectId(uid) })
      .exec();
    if (isuserInSub.role === Roles.EMPLOYMENT) {
      const getUidFleep = await this.userModel.aggregate([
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
      ]);
      const permission =
        getUidFleep[0] &&
        getUidFleep[0].accessMenu &&
        getUidFleep[0].accessMenu.some(
          (item: any) => item === 'checkform' || item === 'formaccept',
        );
      if (!permission)
        throw new HttpException(
          {
            message: 'شما مجوز دسترسی به این سرویس را ندارید',
            description: 'username is not correct',
            statusCode: HttpStatus.NOT_ACCEPTABLE,
          },
          HttpStatus.NOT_ACCEPTABLE,
        );
      const repairManagerId = await this.repairManager.findOne({
        uid: getUidFleep[0]._id,
      });
      items.repairManagerId = repairManagerId._id.toString();
    }
    //change user id when sub user is exist
    const visit_form = await this.visitFormModel.create(items);
    return visit_form;
  }

  async archive(us: any) {
    let uid = us.sub;

    const repair = await this.repairManager.findOne({ uid: uid }).exec();
    const result = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repair._id,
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
          $or: [{ 'lastStatus.status': 'delivered' }],
          // Filter only if the last status matches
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
          fleetManagerDetails: {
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
          acceptMachin: 1,
        },
      },
    ]);
    return result;
  }
  async requestRepair(data: IRequestByRepairMang, uid: string) {
    let fileds: IRequestRepair = {
      machineID: undefined,
      requestRepairList: [],
      status: [],
      uidRequest: undefined,
      //#region
    };
    const repairmanage = await this.repairManager.findOne({
      uid: new Types.ObjectId(uid),
    });
    fileds.repairManagerId = repairmanage._id;
    const machine = await this.machineUserModel.findOne({
      pelacksys: data.pelack,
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
    fileds.machineID = machine._id;
    fileds.driverId = data.driverId;

    data = { ...data, uidRequest: new Types.ObjectId(uid) };

    const result = this.eventEmitter.emit('request.repair.created', data);
    return '';
  }
  async getAllChangeOil(us: any) {
    let uid = us.sub;

    const repairmanage = await this.repairManager.findOne({
      uid: new Types.ObjectId(uid),
    });

    const result = await this.changeOilModel.aggregate([
      {
        $match: {
          repairManagerId: { $in: [repairmanage._id] },
        },
      },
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
        $lookup: {
          from: 'fleetmanagers',
          localField: 'fleetmanager',
          foreignField: '_id',
          as: 'fleetmanager',
        },
      },
      {
        $unwind: '$fleetmanager',
      },
      {
        $project: {
          operations: 1,
          createdAt: 1,
          latestOperationDate: 1,
          operationCount: 1,
          pelack: '$machineID.pelack',
          workshop: '$fleetmanager.workshop',
        },
      },
    ]);

    return result;
  }
  async getAllChangeOilNeedAprove(us: any) {
    let uid = us.sub;

    const repairmanage = await this.repairManager.findOne({
      uid: new Types.ObjectId(uid),
    });

    const result = await this.changeOilModel.aggregate([
      {
        $match: {
          repairManagerId: { $in: [repairmanage._id] },
        },
      },

      {
        $addFields: {
          operations: {
            $filter: {
              input: '$operations',
              as: 'op',
              cond: { $eq: ['$$op.status', 'add_tech'] },
            },
          },
          operationCount: { $size: '$operations' },
        },
      },
      {
        $match: {
          'operations.0': { $exists: true },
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
        $lookup: {
          from: 'fleetmanagers',
          localField: 'fleetmanager',
          foreignField: '_id',
          as: 'fleetmanager',
        },
      },
      {
        $unwind: '$fleetmanager',
      },
      {
        $project: {
          operations: 1,
          createdAt: 1,
          latestOperationDate: 1,
          operationCount: 1,
          pelack: '$machineID.pelack',
          workshop: '$fleetmanager.workshop',
        },
      },
    ]);

    return result;
  }

  async modifyChangeOil(data: IREquestOil) {
    const result = await this.changeOilModel.updateOne(
      { _id: data.idOil },
      {
        $set: {
          'operations.$[op].Services.$[svc].fee': data.fee,
          'operations.$[op].Services.$[svc].nameGoods': data.nameGoods,
        },
      },
      {
        arrayFilters: [{ 'op._id': data.idOpt }, { 'svc._id': data.idService }],
      },
    );
    return result;
  }
  async approveOil(data: IApproveOil) {
    const result = await this.changeOilModel.updateOne(
      { _id: data.idOil },
      {
        $set: {
          'operations.$[op].status': Activiation.FINISH,
        },
      },
      {
        arrayFilters: [{ 'op._id': data.idOpt }],
      },
    );
    return result;
  }

  async allCarwash(type: Activiation, us: any) {
    let uid = us.sub;

    const repairmanage = await this.repairManager.findOne({
      uid: new Types.ObjectId(uid),
    });
    if (!repairmanage) {
      throw new NotFoundException('Repair Manager not found');
    }
    //
    const result = await this.carWashModel.aggregate([
      {
        $match: {
          repairManagerId: { $in: [repairmanage._id] },
        },
      },
      {
        $addFields: {
          operationDoing: {
            $filter: {
              input: '$operations',
              as: 'op',
              cond: { $eq: ['$$op.status', type] },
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
        $lookup: {
          from: 'technicians',
          localField: 'uidTech',
          foreignField: 'uid',
          as: 'uidTech',
        },
      },
      {
        $unwind: '$uidTech',
      },
      {
        $project: {
          operationDoing: 1,
          createdAt: 1,
          pelack: '$machineID.pelack', // فقط pelack رو بگیر از machineID
          nameTech: '$uidTech.name',
          imageprofile: '$uidTech.imageprofile',
        },
      },
    ]);
    return result;
  }
  async getRequestDetails(idmachin: string) {
    const machin = await this.machineUserModel
      .findOne({ _id: new Types.ObjectId(idmachin) })
      .select('pelack kilometers _id driverId ')
      .exec();

    let drivers: { name: string; imageprofile: string }[] = [];
    if (machin?.driverId?.length) {
      drivers = await Promise.all(
        machin.driverId.map(async (item) => {
          const driver = await this.driverModel
            .findOne({ _id: item.uid })
            .lean();
          return {
            imageprofile: driver?.imageprofile ?? '',
            name: driver?.name ?? '',
          };
        }),
      );
    }
    const carwash = await this.carWashModel
      .find({
        machineID: new Types.ObjectId(idmachin),
      })
      .select('operations')
      .sort({ createdAt: -1 });
    const chaingeOil = await this.changeOilModel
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

  async getCutomerAmar(idFleet: string, us: any) {
    let uid = us.sub;

    const repairmanage = await this.repairManager.findOne({
      uid: new Types.ObjectId(uid),
    });
    if (!repairmanage) {
      throw new NotFoundException('Repair Manager not found');
    }

    const repairmanager = await this.repairManager.findOne({ uid: uid });

    const statuses = [
      'request_to_repairmanager',
      'repairing',
      'delivery',
      'finished_repairing',
      'delivered',
      'cancel_by_requester',
    ];

    const counts = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repairmanager._id,
          $or: [
            { fleetId: new Types.ObjectId(idFleet) },
            { driverId: new Types.ObjectId(idFleet) },
          ],
        },
      },
      {
        $addFields: {
          lastStatus: {
            $arrayElemAt: ['$status', -1], // آخرین وضعیت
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
    };
    return result;
  }

  async getRepairingAmarCustomer(idFleet: string, us: any) {
    let uid = us.sub;

    const repairmanage = await this.repairManager.findOne({
      uid: new Types.ObjectId(uid),
    });
    if (!repairmanage) {
      throw new NotFoundException('Repair Manager not found');
    }
    const repairmanager = await this.repairManager.findOne({ uid: uid });
    if (!repairmanager) {
      throw new NotFoundException('Repair Manager not found');
    }
    const results = await this.requestRepairModel.aggregate([
      {
        $match: {
          repairManagerId: repairmanager._id,
          $or: [
            { fleetId: new Types.ObjectId(idFleet) },
            { driverId: new Types.ObjectId(idFleet) },
          ],
        },
      },

      {
        $sort: { createdAt: -1 }, // Optional: get the latest per machineID
      },
      {
        $addFields: {
          lastStatus: {
            $arrayElemAt: ['$status', -1], // Extract the last status in the array
          },
        },
      },
      {
        $group: {
          _id: '$machineID', // Group by machineID
          doc: { $first: '$$ROOT' }, // Take the first document in each group
        },
      },

      {
        $lookup: {
          from: 'machineusers',
          localField: '_id', // _id is machineID
          foreignField: '_id',
          as: 'machineInfo',
        },
      },
      {
        $unwind: '$machineInfo',
      },
      {
        $project: {
          _id: 0,
          machineID: '$_id',
          machineInfo: {
            pelack: 1,
            _id: 1,
          },
          lastStatus: 1,
        },
      },
    ]);
    return results;
  }
  async getCarwashlisthByPlack(pelack: string) {
    const cmachineId = await this.machineUserModel.findOne({
      pelacksys: pelack,
    });
    if (!cmachineId) {
      throw new HttpException(
        {
          message: 'ماشین یافت نشد',
          description: 'username is not correct',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    }
    const carwash = await this.carWashModel
      .findOne({
        machineID: cmachineId._id,
      })
      .select('operations');
    if (!carwash) {
      throw new HttpException(
        {
          message: 'ماشین یافت نشد',
          description: 'username is not correct',
          statusCode: HttpStatus.NOT_ACCEPTABLE,
        },
        HttpStatus.NOT_ACCEPTABLE,
      );
    }
    return carwash;
  }
}
