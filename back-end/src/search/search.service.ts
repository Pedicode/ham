import { Injectable } from '@nestjs/common';
import { IGetUsename } from './interface/get_username.interface';
import { InjectModel } from '@nestjs/mongoose';
import { Repairmanager } from 'src/schemas/users/repairmanager.schema';
import { Model } from 'mongoose';
import { FleetManager } from 'src/schemas/users/fleetmanager.schema';
import { detectTextType } from 'src/util/detectCode';
import { User } from 'src/schemas/users/users.schema';
import { convertToEnglishDigits } from 'src/util/convert';
import { Driver } from 'src/schemas/users/driver.schema';
import { MachineUser } from 'src/schemas/machine/user.machine.schema';
import { ServiceType } from 'src/schemas/admin/service_type.schema';

@Injectable()
export class SearchService {
  constructor(
    @InjectModel(Repairmanager.name)
    private readonly repairManagerModel: Model<Repairmanager>,
    @InjectModel(FleetManager.name)
    private readonly fleetManagerModel: Model<FleetManager>,
    @InjectModel(User.name) private readonly userModle: Model<User>,
    @InjectModel(Driver.name) private readonly driverModle: Model<Driver>,
    @InjectModel(MachineUser.name)
    private readonly machinUserModel: Model<MachineUser>,
    @InjectModel(ServiceType.name)
    private readonly serviceTypeModel: Model<ServiceType>,
  ) {}

  async getUsername(data: IGetUsename) {
    if (data.search.trim().includes('all')) {
      switch (data.type) {
        case 'fleet':
          const fleetManager = await this.fleetManagerModel
            .find({})
            .select('workshop _id logo');
          return fleetManager;

        case 'repairmanagent':
          const repairManager = await this.repairManagerModel
            .find({})
            .select('workshop _id logo');
          return repairManager;

        case 'listservice':
          const service = await this.serviceTypeModel
            .find({})
            .select('name _id duration');

          return service;

        default:
          return null;
      }
    } else {
      const searchTyoe = detectTextType(data.search.trim().toLowerCase());

      if (searchTyoe === 'persian') {
        if (data.type === 'fleet') {
          const fleetManager = await this.fleetManagerModel
            .find({
              $or: [
                { workshop: data.search.trim() },
                { workshop: { $regex: data.search.trim(), $options: 'i' } },
              ],
            })
            .select('workshop _id logo');
          return fleetManager;
        } else if (data.type === 'repairmanagent') {
          const repairManager = await this.repairManagerModel
            .find({
              $or: [
                { workshop: data.search.trim() },
                { workshop: { $regex: data.search.trim(), $options: 'i' } },
              ],
            })
            .select('workshop _id logo');
          return repairManager;
        } else if (data.type === 'listservice') {
          const service = await this.serviceTypeModel
            .find({
              $or: [
                { name: data.search.trim() },
                { name: { $regex: data.search.trim(), $options: 'i' } },
              ],
            })
            .select('name _id duration');
          return service;
        }
      }
      if (searchTyoe === 'code') {
        const user = await this.userModle
          .findOne({ username: data.search.trim().toLowerCase() })
          .exec();
        if (!user) return null;
        switch (data.type) {
          case 'fleet':
            const fleetManager = await this.fleetManagerModel
              .find({ uid: user._id })
              .select('workshop _id logo');

            return fleetManager;

          case 'repairmanagent':
            const repairManager = await this.repairManagerModel
              .find({ uid: user._id })
              .select('workshop _id logo');
            return repairManager;

          case 'driver':
            const driver = await this.driverModle
              .find({ uid: user._id })
              .select('name _id imageprofile');
            return driver;

          default:
            return null;
        }
      }
      if (searchTyoe === 'number' || searchTyoe === 'mobile') {
        const mobile = convertToEnglishDigits(data.search.trim());
        const user = await this.userModle.findOne({ mobile: mobile }).exec();
        if (data.type === 'driver') {
          if (!user) return null;
          const driver = await this.driverModle
            .find({ uid: user._id })
            .select('name _id imageprofile');
          return driver;
        }
      }
    }
  }

  async checkPelack(pelacksys: string) {
    const exist = await this.machinUserModel.findOne({ pelacksys: pelacksys });
    return exist
      ? { _id: exist._id, permission: 'granted' }
      : { _id: '', permission: 'denied' };
  }
}
