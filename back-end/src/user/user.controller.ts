import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Optional,
  Param,
  ParseFilePipeBuilder,
  Patch,
  Post,
  Put,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import {
  ChangePAsswordDTO,
  IUserAccessUserDTO,
  UserCreateDto,
  UsernameUpdateProfileDto,
  UsernameUpdateProfileDtoDriver,
  UserUpdateProfileDto,
} from './dto/user_create.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { BufferedFile } from 'src/fileUpload/file.model';
import { Throttle } from '@nestjs/throttler';
import { AuthGuard } from 'src/auth/guard/auth.guard';

import { LocalFileService } from 'src/fileUpload/local-file.service';
import { GasDto } from './dto/gas.dto';
import { CreateReportMachineDto } from './dto/create-report-machine.dto';
import { AutoSinginDto } from 'src/auth/dto/singin.dto';
import { Request, Response as ExpressResponse } from 'express';
import { UAParser } from 'ua-parser-js';

@Controller({ path: 'user', version: '1' })
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly fileService: LocalFileService,
  ) {}

  @HttpCode(HttpStatus.CREATED)
  @Post('/create')
  @Throttle({ short: { limit: 2, ttl: 10000 } })
  @UseInterceptors(
    FileInterceptor('imageprofile', {
      limits: {
        fileSize: 2 * 1024 * 1024, // 2MB
      },
    }),
  )
  async createUser(
    @Body() createUserDto: UserCreateDto,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addFileTypeValidator({
          fileType: '.(jpg|jpeg|png|gif)$',
        })
        .addMaxSizeValidator({
          maxSize: 1024 * 1024 * 2, // 2MB
          message: 'حجم فایل نباید بیشتر از ۲ مگابایت باشد',
        })
        .build({
          fileIsRequired: true,
          exceptionFactory: (errors) => {
            return new HttpException(
              {
                message: 'حجم فایل نباید بیشتر از ۲ مگابایت باشد',
                errors,
              },
              HttpStatus.BAD_REQUEST,
            );
          },
        }),
    )
    imageprofile: BufferedFile,
    @Req() req: Request,
  ) {
    let uploaded_image = await this.fileService.upload(imageprofile);
    createUserDto.imageprofile = uploaded_image.url;
    return await this.userService.crateUser(createUserDto);
  }

  @Get('/machineslist')
  async getAllMachineList() {
    return await this.userService.getAllMachineList();
  }

  @UseGuards(AuthGuard)
  @Get('/profile')
  async profile(@Req() req: Request) {
    return this.userService.profile(req.user);
  }

  @UseGuards(AuthGuard)
  @Post('/profile/modify')
  @UseInterceptors(FileInterceptor('imageprofile'))
  async updateprofile(
    @Body() data: UserUpdateProfileDto,
    @Optional()
    @UploadedFile()
    imageprofile: BufferedFile,
    @Req() req: Request,
  ) {
    if (imageprofile) {
      const uploaded_image = await this.fileService.upload(imageprofile);
      if (data.lastimage) {
        await this.fileService.deleteFile('hyperfix', data.lastimage);
      }
      data.image = uploaded_image.url;
    }
    data.username ? (data.username = data.username.toLowerCase()) : null;
    return this.userService.updateProfile(data, req.user);
  }

  @UseGuards(AuthGuard)
  @Post('/employe/modify')
  @UseInterceptors(FileInterceptor('imageprofile'))
  async updateUserNameprofile(
    @Body() data: UsernameUpdateProfileDto,
    @Optional()
    @UploadedFile()
    imageprofile: BufferedFile,
    @Req() req: Request,
  ) {
    if (imageprofile) {
      const uploaded_image = await this.fileService.upload(imageprofile);
      data.image = uploaded_image.url;
    }

    return this.userService.updateUsenameProfile(data, req.user);
  }

  @UseGuards(AuthGuard)
  @Post('/driver/modify')
  @UseInterceptors(FileInterceptor('imageprofile'))
  async updateDriverProfile(
    @Body() data: UsernameUpdateProfileDtoDriver,
    @Optional()
    @UploadedFile()
    imageprofile: BufferedFile,
  ) {
    if (imageprofile) {
      const uploaded_image = await this.fileService.upload(imageprofile);
      data.image = uploaded_image.url;
    }
    return this.userService.updateDriverProfile(data);
  }
  @UseGuards(AuthGuard)
  @Put('/account/add')
  async createAccessUser(@Body() item: IUserAccessUserDTO, @Req() req) {
    return await this.userService.createAccessUser(item, req.user);
  }
  @UseGuards(AuthGuard)
  @Put('/profile/changepassword')
  async changePassword(@Body() item: ChangePAsswordDTO, @Req() req) {
    return await this.userService.changePassword(item, req.user);
  }

  @UseGuards(AuthGuard)
  @Get('/account')
  async getAccessUserList(@Req() req) {
    return await this.userService.getAccessUserList(req.user);
  }
  @UseGuards(AuthGuard)
  @Put('/account/status')
  async deleteAccessUser(@Body() id: string, status: boolean, @Req() req) {
    return await this.userService.deleteAccessUser(id, status, req.user);
  }
  @UseGuards(AuthGuard)
  @Get('/request/fee/:idr')
  async fee(@Param('idr') idr: string) {
    return await this.userService.fee(idr);
  }
  @UseGuards(AuthGuard)
  @Get('/disconnect')
  async disconnect(@Req() req) {
    return await this.userService.disconnectWebsocket(req.user);
  }
  @UseGuards(AuthGuard)
  @Post('/gas')
  async addGas(@Body() items: GasDto, @Req() req) {
    return await this.userService.addGas(items, req.user);
  }
  @UseGuards(AuthGuard)
  @Post('/driver/report')
  async addReport(@Body() items: CreateReportMachineDto, @Req() req) {
    items.uid = req.user.sub; // Ensure uid is set from the request user
    return await this.userService.addReportMachine(items, req.user);
  }

  @UseGuards(AuthGuard)
  @Get('/gas/:idm')
  async listGas(@Param('idm') idm: string, @Req() req) {
    return await this.userService.listGas(idm, req.user);
  }
  @UseGuards(AuthGuard)
  @Get('/report/driver/:idm')
  async listReport(@Param('idm') idm: string, @Req() req) {
    return await this.userService.listReport(idm, req.user);
  }
  @UseGuards(AuthGuard)
  @Get('/accounds')
  async checkOtherUser(@Req() req) {
    return await this.userService.checkOtherUser(req.user);
  }
  @UseGuards(AuthGuard)
  @Post('/accounds/singin')
  async autoSingin(
    @Body() signinDto: AutoSinginDto,
    @Req() req: Request,
    @Res() res: ExpressResponse,
  ) {
    const ip =
      req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'];
    const parser = new UAParser();
    parser.setUA(userAgent);
    const systemInfo = parser.getResult(); // Parse the User-Agent string
    const system = `${systemInfo.os.name} ${systemInfo.os.version} - ${systemInfo.browser.name} ${systemInfo.browser.version}`;
    const result = await this.userService.autologin(
      {
        ip: ip[0],
        system: system,
        uid: signinDto.uid,
      },
      req.user,
    );
    res.cookie('token', result.accessToken, {
      httpOnly: true,
      secure: true, // Ensure this is true only in production
      maxAge: 60 * 60 * 24 * 100 * 1000, // 7 days in milliseconds
      path: '/',
      domain: 'hamfix.ir',
      sameSite: 'none', // Required for cross-site cookies
    });

    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: true, // Ensure this is true only in production
      maxAge: 60 * 60 * 24 * 200 * 1000, // 100 days in milliseconds
      path: '/',
      domain: 'hamfix.ir',
      sameSite: 'none', // Required for cross-site cookies
    });
    return res.status(200).json(result);
  }
}
