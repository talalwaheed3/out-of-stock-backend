import { ObjectId } from "mongoose";

export interface IOrder{
  _id?: string | ObjectId
  user_id: ObjectId
  total_bill: number
  total_quantity: number
}

export interface IOrderItem {
  _id?: string | ObjectId
  order_id?: ObjectId
  product_id: ObjectId
  quantity: number
  total_price: number
}
