import { Request, Response, NextFunction } from 'express';
import { me } from '../shared/api/me.js';

export const authMiddleware = async (req:Request, res:Response, next:NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  console.log(authHeader);

  const userData = await me(authHeader);

  if(!userData) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  next();
}