interface SubType {
  name: string;
  description: string;
}

export interface AddRepairType {
  name: string;
  subType: SubType[];
}
