import { Router } from "express";
import { GroupsService } from "./groups.service.js";


const router = Router();
const groupsService = new GroupsService();

router.get('/', async (req, res) => {
  const groups = await groupsService.getGroups();

  res.status(200).json(groups);
})

export const groupsRouter = router;