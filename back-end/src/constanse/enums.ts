export enum UserState {
  ACTIVE = 'active',
  INACTIVE = 'disactive',
  PENDING = 'pending',
  BANNED = 'banned',
}

export enum AdvanceEnum {
  Approve = 'approve',
  DISAPPROVE = 'disapprove',
  PENDING = 'pending',
}
export enum ChatStatuse {
  SENT = 'sent',
  SENDED = 'sended',
  SEEN = 'seen',
  SENDING = 'sending',
  RECIVE = 'recive',
  READ = 'read',
  WRITING = 'writing',
}
export enum ChatTypeFile {
  TEXT = 'text',
  IMAGE = 'image',
  VIDEO = 'video',
  VOICE = 'voice',
  PDF = 'pdf',
}

export enum AllarmStatuse {
  PENDING = 'pending',
  DONE = 'done',
}

export enum TypeAllarmStatuse {
  DAILY = 'daily',
  DATE = 'date',
  DATETIME = 'datetime',
  MONTH = 'month',
}
export enum Roles {
  ADMIN = 'adminhydrofix',
  DRIVER = 'driver',
  FLEETMANAGER = 'fleetmanager',
  REPAIRMANAGER = 'repairmanager',
  THECHNECIAN = 'technecian',

  ///OFICE ROLES

  ADMINISTRATIVE = 'administrative',
  EMPLYOE = 'employe',
  EMPLOYMENT = 'employment',
  EMPLOYMENTAMIN = 'employmentadmin',
  FINANCIAL = 'financial',
  MARKETING = 'marketing',
  PURCHASE = 'purchase',
  SALE = 'sale',
  WORKSHOP_MANAGER = 'workshopManager',
  WORKSHOP_SUPERVISOR = 'workshopSupervisor',
  SECRETARY = 'secretary',
  SIMPLE_WORKER = 'simpleWorker',
  SKILLED_WORKER = 'skilledWorker',
  TECHNOLOGY = 'technology',
  OFFICE_EMPLOYEE = 'officeEmployee',
}

export enum UserType {
  DRIVER = 'driver',
  FLEETMANAGER = 'fleetmanager',
  REPAIRMANAGER = 'repairmanager',
  TECHNICIAN = 'technician',
  EMPLOYMENT = 'employment',
}
export enum TypeTask {
  TODAY = 'today',
  CALLENDER = 'Callender',
  Roteen = 'roteen',
}
export enum StatusTask {
  CLOSED = 'closed',
  OPEN = 'open',
  CONSIDERING = 'considering',
  PREFERED = 'preferred',
}
export enum Activiation {
  ACTIVE = 'active',
  DISACTIVE = 'disactive',
  UNKNOWN = 'unkown',
  INITIAL_CONSIDERING = 'initial_considering',
  FINISHED_INITIAL_CONSIDERING = 'finished_initial_considering',
  REPAIRING = 'repairing',
  FINISHED_REPAIRING = 'finished_repairing',
  DOING = 'doing',
  FINISH = 'finish',
  ADDBYTECH = 'add_tech',
}

export enum AllarmStatus {
  PENDING = 'pending',
  DONE = 'done',
  DIGRANTED = 'disgranted',
}

export enum BeforAfter {
  BEFOR = 'befor',
  AFTER = 'after',
}
export enum TypeUser {
  FLEET = 'fleet',
  DRIVER = 'driver',
  REPAIR = 'repair',
}

export enum RepairEnumStatus {
  REQUEST_TO_FLEET = 'request_to_fleet',
  REQUEST_TO_REPAIR_MANAGER = 'request_to_repairmanager',
  ACCEPT_BY_FLEETER_MANAGER_SEND_DATE = 'accept_by_fleetrmanager_send_date',
  REQUEST_DRIVER_SEND_DATE = 'request_by_driver_send_date',
  ACCEPT_BY_REPAIR_MANAGER_SEND_DATE = 'accept_by_repairmanager_send_date',
  ACCEPT_BY_REPAIR_MANAGER_SEND_MACHINE = 'accept_by_repairmanager_send_machine',
  NOT_ACCEPTABLE_BY_FLEET = 'not_acceptable_by_fleet',
  NOT_ACCEPTABLE_BY_REPAIR_MANAGER = 'not_acceptable_by_repairmanager',
  FINISHED_REPAIRING = 'finished_repairing',
  REPAIRING = 'repairing',
  DELIVERING = 'delivering',
  DELIVERED = 'delivered',
  COMTOGET = 'contoget',
  ACCEPT_REPAIR_CHEKING = 'accept_repair_checking',
  SEND_CHEKLIST_FOR_ACCEPT = 'send_checklist_to_accept',
  ACCEP_TO_REPAIRING = 'accept_to_repairing',
  CANCEL_BY_REQUESTER = 'cancel_by_requester',
  ARCHIVE = 'arcive',
}

export enum TypeEquepment {
  NEW = 'new',
  SECOND_HAND = 'secondـhand',
}

export enum TypeOfConside {
  INITIAL = 'initial',
  REPAIRING = 'repairing',
  INPUT = 'in',
  OUTPUT = 'out',
}
export enum StatusOfConside {
  OK = 'ok',
  CH = 'ch',
  RE = 're',
}
