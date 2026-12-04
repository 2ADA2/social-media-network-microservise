import { getAllGroups } from "./api/get-all-groups.js";

export class GroupsService {
  public async getGroups () {
    const groups = await getAllGroups();

    return groups;
  }
}