import { ObjectId } from "mongoose";

export interface ICategory{
  _id?: string | ObjectId;
  name: string
}
