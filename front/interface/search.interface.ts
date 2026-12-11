export interface IResponsSearchUID {
  _id: string;
  workshop?: string;
  logo?: string;
  name?: string;
  imageprofile?: string;
  duration?: number;
}
export interface IDriver {
  uid: string;
}
export interface ISearchRequestUID {
  search: string;
  type: "fleet" | "repairmanagent" | "driver" | "listservice";
}
