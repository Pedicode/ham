import axiosInstance from "@/config/axios";
import { ISearchRequestUID } from "@/interface/search.interface";

export class Search {
  constructor() {}

  async getSearchWorkshops(data: ISearchRequestUID) {
    const respos = await axiosInstance.post(`search/uid`, data);
    return respos.data;
  }
  async pelachCheck(pelacksys: string) {
    const respos = await axiosInstance.get(`search/pelack/${pelacksys}`);
    return respos.data;
  }
}
