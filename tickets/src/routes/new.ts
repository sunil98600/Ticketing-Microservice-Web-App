import express,{Request, Response} from "express";
import { requestAuth } from "../middlewares/request-auth";
import {body} from 'express-validator'
import { requestValidation } from "../middlewares/request-validate";
import { Ticket } from "../models/ticket";
const router  = express.Router();

router.post('/api/tickets',requestAuth,[
  body("title").not().isEmpty().withMessage("title is not required"),
  body('price').isFloat({gt : 0}).withMessage('Price must be greater than 0')
], requestValidation, async (req: Request, res: Response)=>{
  const {title, price} = req.body;
  const ticket = Ticket.build({
    title,
    price,
    userId : req.currentUser!.id
  })

  await ticket.save();

  res.status(201).send(ticket);

})

export {router as createTicketRouter}