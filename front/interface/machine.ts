export interface IMachinList {
  _id: string;
  typeMachein: string;
  type: string;
  description: string;
  model: string;
  image: string;
}

export interface IAddMachine {
  _id: string;
  machineID: {
    typeMachein: string;
    type: string;
    description: string;
    model: string;
    image: string;
  };
  pelack: string[];
  owner: boolean;
  fleetmanager: string;
  kilometer: number;
}

export interface IResiveMachinList {
  _id: string;
  machineID: {
    typeMachein: string;
    type: string;
    description: string;
    model: string;
    image: string;
  };
  pelack: string[];
  owner: boolean;
  fleetmanager: string;
  kilometers: {
    kilometer: number;
    _id: string;
    createdAt: string;
    updateAt: string;
  };
}

export interface IResiveMachine {
  _id: string;
  machineID: {
    typeMachein: string;
    type: string;
    description: string;
    model: string;
    image: string;
  };
  pelack: string[];
  owner: boolean;
  fleetmanager?: {
    _id?: string;
    workshop: string;
  };
  kilometers: {
    kilometer: number;
    _id: string;
    createdAt: string;
    updateAt: string;
  };
}
