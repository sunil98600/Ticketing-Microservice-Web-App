import { CustomError } from "./CustomError";

export class DatabaseConnectionError extends CustomError {
  statusCode = 500;
  reason = 'Database connection failed';
  constructor(){
    super("Db error");

    Object.setPrototypeOf(this,DatabaseConnectionError.prototype);
  }

  serializeError(){
    return [{message : this.reason }]
  }
}