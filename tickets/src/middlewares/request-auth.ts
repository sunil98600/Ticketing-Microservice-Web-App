import { Request, Response, NextFunction } from "express";
import { NotAuthorizedError } from "@myticketssp/common";


export const requestAuth = (req: Request, res: Response, next : NextFunction) =>{
  if(!req.currentUser){
    throw new NotAuthorizedError();
  }

  next();
}