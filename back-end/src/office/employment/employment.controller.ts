import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { EmploymentService } from './employment.service';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { DRoles } from 'src/auth/authorization/roles.decorator';
import { Roles } from 'src/constanse/enums';
import { AuthGuard } from 'src/auth/guard/auth.guard';
import {
  CreateWorkshopDto,
  DTOAddSatuff,
  DtoEmployeInput,
  EditDtoEmployeInput,
  EditDtoEmployeMenu,
} from './dto/add.emp.dto';
import { Request } from 'express';
import {
  CreateReportDto,
  CreateTaskDto,
  EditTaskDto,
  IConatcTaskDTO,
  IReactionDTO,
  StatusTaskDTO,
} from './dto/task.dto';
import { Types } from 'mongoose';

@Controller({ path: 'employment', version: '1' })
@UseGuards(RolesGuard)
@UseGuards(AuthGuard)
export class EmploymentController {
  constructor(private readonly employmentService: EmploymentService) {}

  @DRoles(Roles.ADMINISTRATIVE)
  @Post('/create')
  async createEmploye(
    @Body() employeData: DtoEmployeInput,
    @Req() req: Request,
  ) {
    return await this.employmentService.createEmploye(employeData, req.user);
  }

  @Put('/edit')
  @DRoles(Roles.ADMINISTRATIVE, Roles.EMPLOYMENT)
  async editEmploye(
    @Body() employeData: EditDtoEmployeInput,
    @Req() req: Request,
  ) {
    return await this.employmentService.editEmploye(employeData, req.user);
  }
  @Put('/menu/edit')
  @DRoles(Roles.ADMINISTRATIVE, Roles.EMPLOYMENT)
  async editEmployeMneu(@Body() employeData: EditDtoEmployeMenu) {
    return await this.employmentService.editEmployeMneu(employeData);
  }

  @Post('/advance/add')
  async advance(@Body() body: any, @Req() req: Request) {
    if (!body.amount || !body.reason)
      throw new BadRequestException('پر کردن تمامی فیلد ها الزامی است');

    return await this.employmentService.advance(body, req.user);
  }

  @Get('tree/:id')
  async getTree(@Param('id') id: string, @Req() req: Request) {
    return await this.employmentService.getTree(id, req.user);
  }
  @Get('/list')
  async getAllEmplye(@Req() req: Request) {
    return await this.employmentService.getAllEmplyment(req.user);
  }

  @Get('/menu')
  async getMenu(@Req() req: Request) {
    return await this.employmentService.getMenu(req.user);
  }

  @Get('/employe/menu/:ide')
  async getMenuEmploye(@Param('ide') ide: string, @Req() req: Request) {
    return await this.employmentService.getMenuEmploye(ide, req.user);
  }

  @Post('/task')
  @DRoles(Roles.ADMINISTRATIVE)
  async addTask(@Body() items: CreateTaskDto, @Req() req: Request) {
    return await this.employmentService.addTask(items, req.user);
  }
  @Get('/onlinecheck')
  @DRoles(Roles.ADMINISTRATIVE)
  async getEmployeConnections() {
    return await this.employmentService.getEmployeConnections();
  }

  @Post('/task/modify')
  async editTask(@Body() items: EditTaskDto) {
    return await this.employmentService.editTask(items);
  }
  @Get('/task/today/:userId')
  async getTodayTask(@Param('userId') userId: string, @Req() req: Request) {
    return await this.employmentService.getTodayTasksByUser(userId, req.user);
  }

  @Get('/task/content/:tid')
  async getContactTasks(@Param('tid') tid: string) {
    return await this.employmentService.getContactTasks(tid);
  }

  @Put('/task/content')
  async addContactTask(@Body() items: IConatcTaskDTO, @Req() req: Request) {
    return await this.employmentService.addContactTask(items, req.user);
  }

  @Get('/task/roteen/:userId')
  async getRoteenTasksByUser(
    @Param('userId') userId: string,
    @Req() req: Request,
  ) {
    return await this.employmentService.getRoteenTasksByUser(userId, req.user);
  }
  @Get('/task/info/:userId')
  async getInfoTask(@Param('userId') userId: string) {
    return await this.employmentService.getInfoTask(userId);
  }

  @Get('/task/overtask/:userId')
  async getDoNotDoneTAsk(@Param('userId') userId: string, @Req() req: Request) {
    return await this.employmentService.getDoNotDoneTAsk(userId);
  }

  @Get('/task/calender/:userId')
  async getCalenderTasksByUser(
    @Param('userId') userId: string,
    @Req() req: Request,
  ) {
    return await this.employmentService.getCalenderTasksByUser(
      userId,
      req.user,
    );
  }

  @Get('/task/fullowup/:userId')
  async getFullowUpTasksByUser(
    @Param('userId') userId: string,
    @Req() req: Request,
  ) {
    return await this.employmentService.getFullowUpTasksByUser(
      userId,
      req.user,
    );
  }

  @Get('/task/closed/:userId')
  async getClosedTasksByUser(
    @Param('userId') userId: string,
    @Req() req: Request,
  ) {
    return await this.employmentService.getClosedTasksByUser(userId, req.user);
  }

  @Put('/task/status')
  async statusTask(@Body() item: StatusTaskDTO) {
    return await this.employmentService.statusTask(item);
  }

  @Get('/task/amar/:userId')
  async getUserTaskStats(@Param('userId') userId: string) {
    return await this.employmentService.getUserTaskStats(userId);
  }

  @Get('/task/amar')
  async getUserTaskStatsEmplye(@Req() req: Request) {
    return await this.employmentService.getUserTaskStatsEmplye(req.user);
  }

  @Post('/worksop')
  async modifyWorksop(@Body() item: CreateWorkshopDto, @Req() req: Request) {
    return await this.employmentService.createWorksope(item, req.user);
  }

  @Get('/worksop')
  async worksop(@Req() req: Request) {
    return await this.employmentService.worksop(req.user);
  }

  @DRoles(Roles.EMPLYOE)
  @Get('/employe/task/today')
  async getTodayTaskEmplye(@Req() req: Request) {
    return await this.employmentService.getTodayTaskEmplye(req.user);
  }

  @DRoles(Roles.EMPLYOE)
  @Get('/employe/task/roteen')
  async getRoteenTasksEmplye(@Req() req: Request) {
    return await this.employmentService.getRoteenTasksEmplye(req.user);
  }
  @DRoles(Roles.EMPLYOE)
  @Get('/employe/task/calender')
  async getCalenderTasksEmplye(@Req() req: Request) {
    return await this.employmentService.getCalenderTasksEmplye(req.user);
  }
  @DRoles(Roles.EMPLYOE)
  @Get('/employe/task/fullowup')
  async getFullowUpTasksEmplye(@Req() req: Request) {
    return await this.employmentService.getFullowUpTasksEmplye(req.user);
  }

  @DRoles(Roles.ADMINISTRATIVE)
  @Put('/employe/report/action')
  async addReaction(@Body() item: IReactionDTO) {
    return await this.employmentService.addReaction(item);
  }
  @DRoles(Roles.ADMINISTRATIVE, Roles.EMPLOYMENT)
  @Put('/employe/structure/action')
  async actionStuff(@Body() item: DTOAddSatuff) {
    return await this.employmentService.actionStaff(item);
  }

  @DRoles(Roles.EMPLYOE)
  @Get('/employe/task/closed')
  async getClosedTasksEmploye(@Req() req: Request) {
    return await this.employmentService.getClosedTasksEmploye(req.user);
  }

  @Put('/employe/report')
  async addReportEmploye(@Body() item: CreateReportDto, @Req() req: Request) {
    return await this.employmentService.addReportEmploye(item, req.user);
  }
  @DRoles(Roles.EMPLYOE)
  @Get('/employe/report')
  async getGroupedReportContentsByDate(@Req() req: Request) {
    return await this.employmentService.getGroupedReportContentsByDate(
      req.user,
    );
  }

  @Get('/employe/report/:uid')
  async getGroupedReportContentsByID(@Param('uid') uid: string) {
    return await this.employmentService.getGroupedReportContentsByID(uid);
  }

  @Get('/profile')
  async profile(@Req() req: Request) {
    return this.employmentService.profile(req.user);
  }
  @Get('/workshop/group')
  async groupByWorkshop(@Req() req: Request) {
    return this.employmentService.groupByWorkshop();
  }
}
