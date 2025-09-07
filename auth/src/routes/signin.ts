import express, {Request, Response} from 'express';
import { body} from 'express-validator';
import { requestValidation } from '../middlewares/request-validate';
import jwt from 'jsonwebtoken';
import { User } from '../models/user';
import { BadRequestError } from '@myticketssp/common';
import { Password } from '../services/Password';
const router = express.Router();

router.post("/api/users/signin",
  [
    body('email')
    .isEmail()
    .withMessage('Email must be valid'),
    body('password')
    .trim()
    .notEmpty()
    .withMessage('You must supply the password')
  ],
  requestValidation,
  async (req: Request,res: Response)=>{
    const {email, password} = req.body;

    const existingUser = await User.findOne({email});
    if(!existingUser){
      throw new BadRequestError('Invalid credentials');
    }

    const passwordMatch = await Password.compare(existingUser.password, password);
    
    if(!passwordMatch){
      throw new BadRequestError('Invalid credemtials');
    }

    const userJwt = jwt.sign({
        id : existingUser.id,
        email : existingUser.email
      }, 
      process.env.JWT_KEY!
    )
    
      req.session = {
      jwt : userJwt
    }
    
      res.status(200).send(existingUser);
    
    })
    


export {router as signinRouter}