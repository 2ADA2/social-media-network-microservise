import { Router } from "express";
import { GroupsService } from "./groups.service.js";
import { authMiddleware } from "../middleware/auth.middleware.js";


const router = Router();
const groupsService = new GroupsService();

router.get('/', authMiddleware, async (_req, res) => {
  const groups = await groupsService.getGroups();

  res.status(200).json(groups);
})

export const groupsRouter = router;