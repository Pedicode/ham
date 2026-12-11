import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Optional,
  ParseFilePipeBuilder,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { DRoles } from 'src/auth/authorization/roles.decorator';
import { Roles } from 'src/constanse/enums';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import { Throttle } from '@nestjs/throttler';
import { FileInterceptor } from '@nestjs/platform-express';
import { MachineFieldDto } from './dto/add_machine.dto';
import { BufferedFile } from 'src/fileUpload/file.model';
import { Request } from 'express';
import { IAddMachine } from './interface/add_machine.interface';
import { AddRepairTypeDto } from './dto/add_reapir_type.dto';
import { CreateLCKeepDto } from './dto/add_lckeep.dto';
import { CreateLCSolveProblemDto } from './dto/add_lcsolve.dto';
import { CreateStatuseDto, ServiceDTO } from './dto/add_service';
import { LocalFileService } from 'src/fileUpload/local-file.service';
import { DtoEmployeInput } from 'src/office/employment/dto/add.emp.dto';

@Controller({ path: 'admin', version: '1' })
@UseGuards(RolesGuard)
@DRoles(Roles.ADMIN)
@UseGuards(AuthGuard)
export class AdminController {
  constructor(
    private readonly adminService: AdminService,
    private readonly fileService: LocalFileService,
  ) {}

  // 添加机器
  @HttpCode(HttpStatus.CREATED)
  @Post('/machine/create')
  @Throttle({ short: { limit: 2, ttl: 10000 } })
  @UseInterceptors(FileInterceptor('image'))
  async addMachine(
    @Body() machineFieldDto: MachineFieldDto,
    @Optional()
    @UploadedFile()
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addFileTypeValidator({
          fileType: '.(jpg|jpeg|png|gif)$',
        })
        .addMaxSizeValidator({ maxSize: 1024 * 1024 * 2 })
        .build(),
    )
    image: BufferedFile,
    @Req() req: Request,
  ) {
    const user: any = req.user;
    let uploaded_image: any;
    let data: IAddMachine = {
      _id: machineFieldDto._id,
      type: machineFieldDto.type,
      model: machineFieldDto.model,
      typeMachein: machineFieldDto.typeMachein,
      uidAdd: user?.sub,
      description: machineFieldDto.description,
    };
    if (image) {
      uploaded_image = await this.fileService.upload(image, 'machine');
      data.image = uploaded_image.url;
    }

    return await this.adminService.addMachine(data);
  }

  @HttpCode(HttpStatus.CREATED)
  @Post('/reparsetting/create')
  async reparingCreate(
    @Body() typeRepairDto: AddRepairTypeDto,
    @Req() req: Request,
  ) {
    const user: any = req.user;
    let data: any;
    if (typeRepairDto.action !== 'delete') {
      data = {
        name: typeRepairDto.name,
        subType: typeRepairDto.subType,
        uidAdd: user?.sub,
      };
    } else {
      data = {
        _id: typeRepairDto._id,
        action: typeRepairDto.action || '',
      };
    }

    return await this.adminService.addTypeRepair(data);
  }

  @HttpCode(HttpStatus.CREATED)
  @Post('/learning/lcKeep')
  async addlcKeep(@Body() createLCKeepDto: CreateLCKeepDto) {
    return await this.adminService.addlcKeep(createLCKeepDto);
  }

  @HttpCode(HttpStatus.CREATED)
  @Post('/learning/lcsolveproblem')
  async addlcsolve(@Body() createLCSolveDto: CreateLCSolveProblemDto) {
    return await this.adminService.addlcsolve(createLCSolveDto);
  }

  @HttpCode(HttpStatus.CREATED)
  @Post('/service/add')
  async addService(@Body() service: ServiceDTO) {
    return await this.adminService.addService(service);
  }
  @Get('/connection')
  async websoketDetails() {
    return await this.adminService.websoketDetails();
  }
  @Get('/amar/user')
  async amarUser() {
    return await this.adminService.amarUser();
  }
  @Post('/user/statuse')
  async statusUser(@Body() username: CreateStatuseDto) {
    return await this.adminService.statusUser(username);
  }

  @Post('/employe/add')
  async createEmploye(@Body() employeData: DtoEmployeInput) {
    return await this.adminService.createEmploye(employeData);
  }
}
