export interface IContactContent {
  contact: string;
  _id: string;
  createdAt: string; // ISO date string
}

export interface GroupedContactByDate {
  date: string; // format: YYYY/MM/DD
  contents: IContactContent[];
}

export interface IMenu {
  menu: string[];
}
