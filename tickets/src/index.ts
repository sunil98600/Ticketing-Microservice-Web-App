import mongoose from 'mongoose';
import {app} from './app'
const start = () =>{
  if(!process.env.JWT_KEY){
    throw new Error('JWT_KEY Not Found')
  }
  if(!process.env.MONGO_URI){
    throw new Error('MONGO_URI Not Found')
  }
  try{
    mongoose.connect(process.env.MONGO_URI!);
    console.log("mongodb connected");
  }catch (err){
    console.error(err);
  }

  app.listen(3000,()=>{
  console.log("Listening on port 3000!!!!!");
  })

}

start();

