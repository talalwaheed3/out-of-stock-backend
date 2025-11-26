import {ObjectId} from "mongoose";

export interface IUser{
  _id?: string | ObjectId;
  name: string;
  email: string
  password: string
  gender?: string
  role: string
}
